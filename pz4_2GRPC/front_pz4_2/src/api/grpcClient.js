import { KursantServiceClient } from '../proto/kursant_grpc_web_pb';
import * as kursantPb from '../proto/kursant_pb';

const clientHost = "http://localhost:8081";
const client = new KursantServiceClient(clientHost);

// GetKursants
export const getKursants = async () => {
    return new Promise((resolve, reject) => {
        const request = new kursantPb.Empty();
        client.getKursants(request, {}, (err, response) => {
            if (err) {
                reject(err.message);
            } else {
                const kursants = response.toObject().kursantsList;
                resolve(kursants);
            }
        });
    });
};

// GetKursant
export const getKursant = async (id) => {
    return new Promise((resolve, reject) => {
        const request = new kursantPb.KursantId();
        request.setId(id);
        client.getKursant(request, {}, (err, response) => {
            if (err) {
                reject(err.message);
            } else {
                resolve(response.toObject());
            }
        });
    });
};

// CreateKursant
export const createKursant = async (kursantData) => {
    return new Promise((resolve, reject) => {
        const request = new kursantPb.Kursant();
        request.setName(kursantData.name);
        request.setAge(kursantData.age);
        request.setMilitaryRank(kursantData.militaryRank);

        client.createKursant(request, {}, (err, response) => {
            if (err) {
                reject(err.message);
            } else {
                resolve(response.toObject());
            }
        });
    });
};

// UpdateKursant
export const updateKursant = async (kursantData) => {
    return new Promise((resolve, reject) => {
        const request = new kursantPb.Kursant();
        request.setId(kursantData.id);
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

// DeleteKursant
export const deleteKursant = async (id) => {
    return new Promise((resolve, reject) => {
        const request = new kursantPb.KursantId();
        request.setId(id);

        client.deleteKursant(request, {}, (err, response) => {
            if (err) {
                reject(err.message);
            } else {
                resolve(response.toObject());
            }
        });
    });
};
