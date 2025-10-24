import { Schema, model, Document } from "mongoose";
import { UserRole } from "../types/auth.types.ts";
const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    name: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        minlength: 6,
    },
    profilePic: {
        type: String,
        default: "",
    },
    role: {
        type: String,
        enum: Object.values(UserRole),
        default: UserRole.USER
    },
    refreshToken: {
        type: String
    }
}, { timestamps: true });
const User = model("User", userSchema);
export default User;
