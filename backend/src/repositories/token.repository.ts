import User from "../models/User.ts"

class TokenRepository {
    storeRefreshToken = async (userId: string, token: string): Promise<void> => {
        if (!userId) throw new Error("Missing user ID when storing refresh token.");

        const user = await User.findById(userId);
        if (!user) throw new Error("User not found while storing refresh token.");

        user.refreshToken = token;
        await user.save();
    };

    verifyRefreshTokenInDB = async (userId: string, token: string): Promise<boolean> => {
        const exists = await User.findOne({_id: userId, refreshToken: token});
        return exists ? true : false;
    }

    updateRefreshToken = async (userId: string, oldToken: string, newToken: string): Promise<void> => {
        await User.updateOne({_id: userId, refreshToken: oldToken}, {refreshToken: newToken});
    }

    removeRefreshToken = async (userId: string, token: string): Promise<void> => {
        const user = await User.findById(userId);
        if (!user) throw new Error("User not found");
        user.refreshToken = "";
        await user?.save();
    }
}

export default TokenRepository;