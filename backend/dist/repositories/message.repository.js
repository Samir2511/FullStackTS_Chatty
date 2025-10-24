import Message, {} from "../models/Message.ts";
import User, {} from "../models/User.ts";
class MessageRepository {
    otherUsers = async (loggedInUserId) => {
        const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");
        return filteredUsers;
    };
    messages = async (myId, userToChatId) => {
        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: userToChatId },
                { senderId: userToChatId, receiverId: myId }
            ]
        });
        return messages;
    };
    createMessage = async (messageData) => {
        const newMessage = new Message(messageData);
        newMessage.save();
        return newMessage;
    };
}
export default MessageRepository;
