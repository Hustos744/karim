const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const mysql = require('mysql2/promise');
const { addReflection } = require('grpc-server-reflection');
const path = require('path');
const fs = require('fs');

// 🔹 Шляхи
const PROTO_PATH = path.join(__dirname, 'kursant.proto');
const DESCRIPTOR_PATH = path.join(__dirname, 'descriptor.pb');

// 🔹 Завантаження proto
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
});
const kursantProto = grpc.loadPackageDefinition(packageDefinition).kursant;

// 🔹 Підключення до MySQL
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '123qwe',
    database: 'kursant_db',
});

// 🔹 Методи
async function GetKursants(call, callback) {
    try {
        const [rows] = await db.query('SELECT * FROM kursants');
        const kursants = rows.map(r => ({
            id: r.id,
            name: r.name,
            age: r.age,
            military_rank: r.military_rank,
            created_at: r.created_at.toISOString(),
        }));
        callback(null, { kursants });
    } catch (err) {
        callback(err);
    }
}

async function GetKursant(call, callback) {
    try {
        const [rows] = await db.query('SELECT * FROM kursants WHERE id = ?', [call.request.id]);
        if (rows.length === 0) return callback(new Error('Kursant not found'));

        const r = rows[0];
        callback(null, {
            id: r.id,
            name: r.name,
            age: r.age,
            military_rank: r.military_rank,
            created_at: r.created_at.toISOString(),
        });
    } catch (err) {
        callback(err);
    }
}

async function CreateKursant(call, callback) {
    try {
        const { name, age, military_rank } = call.request;
        const [result] = await db.query(
            'INSERT INTO kursants (name, age, military_rank) VALUES (?, ?, ?)',
            [name, age, military_rank]
        );
        callback(null, { id: result.insertId, name, age, military_rank });
    } catch (err) {
        callback(err);
    }
}

export const updateKursant = async (kursantData) => {
    return new Promise((resolve, reject) => {
        const request = new kursantPb.Kursant();
        request.setId(kursantData.id);  // ❗ Перевір, що це число або рядок
        request.setName(kursantData.name);
        request.setAge(kursantData.age);
        request.setMilitaryRank(kursantData.militaryRank);

        client.updateKursant(request, {}, (err, response) => {
            if (err) {
                reject(err.message);
            } else {
                resolve(response.toObject());
            }
        });
    });
};


async function DeleteKursant(call, callback) {
    try {
        await db.query('DELETE FROM kursants WHERE id = ?', [call.request.id]);
        callback(null, {});
    } catch (err) {
        callback(err);
    }
}

// 🔹 gRPC сервер
const server = new grpc.Server();

server.addService(kursantProto.KursantService.service, {
    GetKursants,
    GetKursant,
    CreateKursant,
    UpdateKursant,
    DeleteKursant,
});

// ✅ Reflection через дескриптор
addReflection(server, DESCRIPTOR_PATH);

// 🔹 Запуск
server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
    console.log('✅ gRPC server with reflection running at http://0.0.0.0:50051');
    server.start();
});
