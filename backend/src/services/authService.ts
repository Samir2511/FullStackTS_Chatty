import type { IUserData, IUser } from "../models/User.ts"
import type { Request, Response} from "express"
import AuthRepository from "../repositories/auth.repository.ts"
import bcrypt from "bcryptjs";
import type { JwtPayload, registerUserData } from "../types/auth.types.ts";
import { tokenService } from "./tokenService.ts";
import TokenRepository from "../repositories/token.repository.ts";
import { getRefreshTokenCookieOptions } from "../lib/cookie.config.ts";
import cloudinary from "../lib/cloudinary.ts";


class AuthService {
    private authRepository: AuthRepository = new AuthRepository();
    private tokenRepository: TokenRepository = new TokenRepository();


    register = async(user: IUserData, res: Response): Promise<registerUserData> => {

        if(!user.email || !user.name || !user.password )
            throw new Error("All fields are required!");

        if(user.password.length < 8) {
            throw new Error("Password must be atleast 8 characters!"); 
        }
        const existingUser = await this.authRepository.findUserByEmail(user.email);

        if(existingUser)
            throw new Error("Email already exists!");

        const salt: string = await bcrypt.genSalt(10);
        const hashedPassword: string = await bcrypt.hash(user.password, salt);

        const newUser = this.authRepository.createUserWithoutSave({
            name: user.name,
            email: user.email,
            password: hashedPassword
        });

        if (!newUser) {
            throw new Error("Invalid user data!");
        }

        await newUser.save();
        
        const payload: JwtPayload = {
            userId: newUser._id as string,
            email: newUser.email,
            name: newUser.name,
            role: newUser.role!,
            profilePic: newUser.profilePic,
        };
        
        const {accessToken, refreshToken} = tokenService.generateTokenPair(payload);

                
        await this.tokenRepository.storeRefreshToken(newUser._id as string, refreshToken);
            
        res.cookie('refreshToken', refreshToken, getRefreshTokenCookieOptions());
        
        
        return {
            userId: newUser._id as string,
            name: newUser.name,
            email: newUser.email,
            profilePic: newUser.profilePic,
            role: newUser.role,
            accessToken: accessToken
        };
    }

    login = async (email: string, password: string, res: Response) => {
        const existingUser = await this.authRepository.findUserByEmail(email);
        

        
        if (!existingUser)
            throw new Error("Invalid credentials!");

        const match = await bcrypt.compare(password, existingUser.password);
        if(!match)
            throw new Error("Credentials doesn't match!");

        // const token = generateToken(existingUser._id as string, res);
        const payload: JwtPayload = {
            userId: existingUser._id as string,
            email: existingUser.email,
            name: existingUser.name,
            role: existingUser.role,
            profilePic: existingUser.profilePic,
        }

        const {accessToken, refreshToken} = tokenService.generateTokenPair(payload);
        await this.tokenRepository.storeRefreshToken(existingUser._id as string, refreshToken);
        res.cookie("refreshToken", refreshToken, getRefreshTokenCookieOptions());
        
        return {
            userId: existingUser._id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role,
            accessToken: accessToken
        };
    }

    logout = async (req: Request, res: Response) => {

        const refreshToken = req.cookies.refreshToken

        if(refreshToken && (req as any).user) {
            await this.tokenRepository.removeRefreshToken((req as any).user.userId, refreshToken);
        }

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV !== "development",
            sameSite: "strict",
            });
    }

    refresh = async (req: Request, res: Response): Promise<string> => {
        const refreshToken = req.cookies.refreshToken;

        if(!refreshToken) {
            throw new Error("No refresh token!");
        }

        const decoded = tokenService.verifyRefreshToken(refreshToken);

        const isValidToken = await this.tokenRepository.verifyRefreshTokenInDB(decoded.userId, refreshToken);
        if(!isValidToken)
            throw new Error("Invalid refresh token!");

        const payload: JwtPayload = {
            userId: decoded.userId,
            email: decoded.email,
            name: decoded.name,
            role: decoded.role,
            profilePic: decoded.profilePic,
        };

        const newAccessToken = tokenService.generateAccessToken(payload);
        return newAccessToken;
    }

    updateProfile = async (profilePic: string, userId: string): Promise<IUser> => {
         if(!profilePic) {
            throw new Error("Profile picture is required");
         }
         const uploadResponse = await cloudinary.uploader.upload(profilePic);
         const updatedUser = await this.authRepository.updateProfilePic(userId, uploadResponse.url);

         return updatedUser;
    }
}

export default AuthService;