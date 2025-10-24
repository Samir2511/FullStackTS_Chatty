import User, {} from "../models/User.ts";
class AuthRepository {
    createUserWithoutSave = (user) => {
        const createdUser = new User(user);
        return createdUser;
    };
    findUserByEmail = async (email) => {
        const foundUser = await User.findOne({ email: email });
        return foundUser;
    };
    updateProfilePic = async (userId, uploadUrl) => {
        const updatedUser = await User.findByIdAndUpdate(userId, { profilePic: uploadUrl }, { new: true });
        return updatedUser;
    };
}
export default AuthRepository;
