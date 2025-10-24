import express from 'express';
import "dotenv/config";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.ts";
import messageRoutes from "./routes/message.routes.ts";
import connectDB from './lib/db.ts';
import cors from "cors";
import {app, server} from "./lib/socket.ts";



const PORT = process.env.PORT || 8000;

app.use(cookieParser());
app.use(express.json({limit: '10mb'}));
app.use(express.urlencoded({extended: true, limit: '10mb'}));
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);



server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`); 
    connectDB();
});