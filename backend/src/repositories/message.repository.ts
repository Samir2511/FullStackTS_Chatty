import Message, { type IMessage, type IMessageData } from "../models/Message.ts";
import User, {type IUser}  from "../models/User.ts";



class MessageRepository {
    otherUsers = async (loggedInUserId: string) : Promise<IUser[]> => {
        const filteredUsers = await User.find({_id: {$ne: loggedInUserId}}).select("-password");
        return filteredUsers;
    }

    messages = async (myId: string, userToChatId: string): Promise<any[]> => {
        const messages = await Message.find({
            $or: [
                {senderId: myId, receiverId: userToChatId},
                {senderId: userToChatId, receiverId: myId}
            ]
        });
        return messages;
    }

    createMessage = async (messageData: IMessageData) => {
        const newMessage = new Message(messageData);
        newMessage.save();
        return newMessage;
    }
}

export default MessageRepository;