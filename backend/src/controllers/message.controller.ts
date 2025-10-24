import type {Request, Response} from "express";
import MessageService from "../services/messageService.ts";

class MessageController {
    private messageService: MessageService = new MessageService();


    getUsersForSidebar = async (req: Request, res: Response) => {
        try {
            const otherUsers = await this.messageService.getUsersForSidebar(req);
            res.status(200).json(otherUsers);
        } catch (error) {
           const errorMessage = (error as Error).message;
            return res.status(400).json({
            error: errorMessage,
            });
        }
    }

    getMessages = async (req: Request, res: Response) => {
        try {
            const messages = await this.messageService.getMessages(req);
            res.status(200).json(messages);
        } catch (error) {
            const errorMessage = (error as Error).message;
            return res.status(400).json({
            error: errorMessage,
            });
        }
    }

    sendMessage = async (req: Request, res: Response) => {
        try {
            const newMessage = await this.messageService.sendMessage(req);
            res.status(201).json(newMessage);
        } catch (error) {
            const errorMessage = (error as Error).message;
            return res.status(500).json({
            error: errorMessage,
            });
        }
    }
}

export default new MessageController();