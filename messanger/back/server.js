require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

app.use(cors());
app.use(express.json());

io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("message", (data) => {
        console.log(`Message from ${socket.id}:`, data);
        io.emit("message", data); // Розсилає всім підключеним клієнтам
    });

    socket.on("disconnect", () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));



const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));


const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);


const Message = require("./models/Message");

io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("message", async (data) => {
        const { token, text } = data;

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const message = new Message({ sender: decoded.userId, text });
            await message.save();

            io.emit("message", { sender: decoded.userId, text });
        } catch (err) {
            console.error("JWT Error:", err.message);
        }
    });

    socket.on("disconnect", () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

