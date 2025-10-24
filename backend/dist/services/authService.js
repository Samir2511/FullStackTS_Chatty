import AuthRepository from "../repositories/auth.repository.ts";
import bcrypt from "bcryptjs";
import { tokenService } from "./tokenService.ts";
import TokenRepository from "../repositories/token.repository.ts";
import { getRefreshTokenCookieOptions } from "../lib/cookie.config.ts";
import cloudinary from "../lib/cloudinary.ts";
class AuthService {
    authRepository = new AuthRepository();
    tokenRepository = new TokenRepository();
    register = async (user, res) => {
        if (!user.email || !user.name || !user.password)
            throw new Error("All fields are required!");
        if (user.password.length < 8) {
            throw new Error("Password must be atleast 8 characters!");
        }
        const existingUser = await this.authRepository.findUserByEmail(user.email);
        if (existingUser)
            throw new Error("Email already exists!");
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        const newUser = this.authRepository.createUserWithoutSave({
            name: user.name,
            email: user.email,
            password: hashedPassword
        });
        if (!newUser) {
            throw new Error("Invalid user data!");
        }
        await newUser.save();
        const payload = {
            userId: newUser._id,
            email: newUser.email,
            name: newUser.name,
            role: newUser.role,
            profilePic: newUser.profilePic,
        };
        const { accessToken, refreshToken } = tokenService.generateTokenPair(payload);
        await this.tokenRepository.storeRefreshToken(newUser._id, refreshToken);
        res.cookie('refreshToken', refreshToken, getRefreshTokenCookieOptions());
        return {
            userId: newUser._id,
            name: newUser.name,
            email: newUser.email,
            profilePic: newUser.profilePic,
            role: newUser.role,
            accessToken: accessToken
        };
    };
    login = async (email, password, res) => {
        const existingUser = await this.authRepository.findUserByEmail(email);
        if (!existingUser)
            throw new Error("Invalid credentials!");
        const match = await bcrypt.compare(password, existingUser.password);
        if (!match)
            throw new Error("Credentials doesn't match!");
        // const token = generateToken(existingUser._id as string, res);
        const payload = {
            userId: existingUser._id,
            email: existingUser.email,
            name: existingUser.name,
            role: existingUser.role,
            profilePic: existingUser.profilePic,
        };
        const { accessToken, refreshToken } = tokenService.generateTokenPair(payload);
        await this.tokenRepository.storeRefreshToken(existingUser._id, refreshToken);
        res.cookie("refreshToken", refreshToken, getRefreshTokenCookieOptions());
        return {
            userId: existingUser._id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role,
            accessToken: accessToken
        };
    };
    logout = async (req, res) => {
        const refreshToken = req.cookies.refreshToken;
        if (refreshToken && req.user) {
            await this.tokenRepository.removeRefreshToken(req.user.userId, refreshToken);
        }
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV !== "development",
            sameSite: "strict",
        });
    };
    refresh = async (req, res) => {
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) {
            throw new Error("No refresh token!");
        }
        const decoded = tokenService.verifyRefreshToken(refreshToken);
        const isValidToken = await this.tokenRepository.verifyRefreshTokenInDB(decoded.userId, refreshToken);
        if (!isValidToken)
            throw new Error("Invalid refresh token!");
        const payload = {
            userId: decoded.userId,
            email: decoded.email,
            name: decoded.name,
            role: decoded.role,
            profilePic: decoded.profilePic,
        };
        const newAccessToken = tokenService.generateAccessToken(payload);
        return newAccessToken;
    };
    updateProfile = async (profilePic, userId) => {
        if (!profilePic) {
            throw new Error("Profile picture is required");
        }
        const uploadResponse = await cloudinary.uploader.upload(profilePic);
        const updatedUser = await this.authRepository.updateProfilePic(userId, uploadResponse.url);
        return updatedUser;
    };
}
export default AuthService;
