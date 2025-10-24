import MessageService from "../services/messageService.ts";
class MessageController {
    messageService = new MessageService();
    getUsersForSidebar = async (req, res) => {
        try {
            const otherUsers = await this.messageService.getUsersForSidebar(req);
            res.status(200).json(otherUsers);
        }
        catch (error) {
            const errorMessage = error.message;
            return res.status(400).json({
                error: errorMessage,
            });
        }
    };
    getMessages = async (req, res) => {
        try {
            const messages = await this.messageService.getMessages(req);
            res.status(200).json(messages);
        }
        catch (error) {
            const errorMessage = error.message;
            return res.status(400).json({
                error: errorMessage,
            });
        }
    };
    sendMessage = async (req, res) => {
        try {
            const newMessage = await this.messageService.sendMessage(req);
            res.status(201).json(newMessage);
        }
        catch (error) {
            const errorMessage = error.message;
            return res.status(500).json({
                error: errorMessage,
            });
        }
    };
}
export default new MessageController();
