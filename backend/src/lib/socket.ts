 import { Server } from "socket.io";
 import http from "http";
 import express from "express";


 const app = express();
 const server = http.createServer(app);
 const io = new Server(server, {
    cors: {
    origin: "http://localhost:5173",
    credentials: true,
    },
 });

 export const getReceiverSocketId = (userId : string) => {
    return userSocketMap[userId];
 }



 const userSocketMap: Record<string, string> = {};

 io.on("connection", (socket) => {

    const userId = socket.handshake.query.userId as string;
    if(userId) userSocketMap[userId] = socket.id
    
    // io.emit() is used to send/trigger/emit events to all connected clients
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
}
 );

 export {io, app, server};