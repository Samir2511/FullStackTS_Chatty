import type {Request} from "express";
import MessageRepository from "../repositories/message.repository.ts";
import type { IUser } from "../models/User.ts";
import cloudinary from "../lib/cloudinary.ts";
import { getReceiverSocketId } from "../lib/socket.ts";
import { io } from "../lib/socket.ts";


class MessageService {
    private messageRepository: MessageRepository = new MessageRepository();

    getUsersForSidebar = async (req: Request) : Promise<IUser[]> => {
        const loggedInUserId = (req as any).user.userId;
        if(!loggedInUserId) 
            throw new Error("Something is wrong with logged in user!");
        const filteredUsers = await this.messageRepository.otherUsers(loggedInUserId);
        if(!filteredUsers)
            throw new Error("No users found!");

        return filteredUsers;
    }

    getMessages = async (req: Request) => {
        const myId = (req as any).user.userId;
        const userToChatId = req.params.id;
        if(!myId) 
            throw new Error("Something is wrong with logged in user!");
        if(!userToChatId)
            throw new Error("User to chat ID is missing!");

        const messages = await this.messageRepository.messages(myId, userToChatId);
        return messages;
    }

    sendMessage = async (req: Request) => {
        const {text, image} = req.body;
        const {id: receiverId} = req.params;
        const senderId = (req as any).user.userId;

        if(!senderId) 
            throw new Error("Something is wrong with logged in user!");

        if(!receiverId)
            throw new Error("Receiver ID is missing!");

        if(!text && !image)
            throw new Error("Message text or image is required!");

        let imageUrl;

        if(image) {
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }
        const newMessage = await this.messageRepository.createMessage({
            senderId,
            receiverId,
            text,
            image: imageUrl});

        

        const receiverSocketId = getReceiverSocketId(receiverId);
        if(receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }

        return newMessage;
    }
}

export default MessageService;