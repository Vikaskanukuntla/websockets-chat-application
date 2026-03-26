import { WebSocketServer , WebSocket } from "ws"
let users = 0;
const wss =  new WebSocketServer({port : 8080})
let allSockets: WebSocket[] = [];
wss.on("connection" , (socket)=> {
    allSockets.push(socket)
    users++;
    console.log(users);

    socket.on("message" , (event) => {
        for(let i =0;i<allSockets.length;i++){
            const s = allSockets[i];
            s.send(event.toString() + "Sent from the server")        
        }
    })

})