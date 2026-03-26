import { WebSocketServer } from "ws";
let users = 0;
const wss = new WebSocketServer({ port: 8080 });
wss.on("connection", (socket) => {
    users++;
    console.log(users);
    socket.on("message", (event) => {
        setTimeout(() => { socket.send(event.toString()); }, 1000);
    });
});
//# sourceMappingURL=index.js.map