import {Schema, model, Document} from "mongoose";

export interface IMessageData {
  senderId: Schema.Types.ObjectId | string;
  receiverId: Schema.Types.ObjectId | string;
  text?: string | undefined;
  image?: string | undefined;
  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}


export interface IMessage extends IMessageData, Document {}


const messageSchema = new Schema({
    senderId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    receiverId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    text: {
        type: String,
    },
    image: {
        type: String,
    }
}, {timestamps: true});


const Message = model("Message", messageSchema);

export default Message;