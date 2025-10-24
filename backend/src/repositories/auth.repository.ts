import User, { type IUser, type IUserData} from "../models/User.ts"


class AuthRepository {

    createUserWithoutSave = (user: IUserData): IUser => {
        const createdUser = new User(user);
        return createdUser;
    }

    findUserByEmail = async (email: string) => {
        const foundUser = await User.findOne({email: email});
        return foundUser;
    }

    updateProfilePic = async (userId: string, uploadUrl: string): Promise<IUser> => {
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {profilePic: uploadUrl},
            {new: true}
        );

        return updatedUser!;
    }
}

export default AuthRepository;