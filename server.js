const express = require("express");
const http = require("http");
const socketio = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketio(server);

app.use(express.static("public"));

let players = {};
let score = {};

io.on("connection", (socket) => {

    socket.on("joinGame", (name) => {
        players[socket.id] = name;
        score[name] = 0;
        io.emit("updatePlayers", players);
    });

    socket.on("answer", (data) => {
        if(data.correct){
            score[data.name] += 10;
        }
        io.emit("updateScore", score);
    });

    socket.on("disconnect", () => {
        delete players[socket.id];
    });
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});