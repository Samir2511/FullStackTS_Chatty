import jwt from "jsonwebtoken"
import type { JwtPayload } from "../types/auth.types.ts";

export class TokenService {
    private accessTokenSecret: string;
    private refreshTokenSecret: string;
    private accessTokenExpiry: string = '15m';
    private refreshTokenExpiry: string = '7d';

    constructor() {
        if (!process.env.JWT_ACCESS_SECRET || !process.env.JWT_REFRESH_SECRET) {
            throw new Error("JWT secrets are not defined in environment variables!");
        }
        
        this.accessTokenSecret = process.env.JWT_ACCESS_SECRET;
        this.refreshTokenSecret = process.env.JWT_REFRESH_SECRET;
    }

    generateAccessToken = (payload: JwtPayload): string => {
        return jwt.sign(payload, this.accessTokenSecret, {
            expiresIn: this.accessTokenExpiry as any,
        });
    }

    generateRefreshToken(payload: JwtPayload): string {
        return jwt.sign(payload, this.refreshTokenSecret, {
            expiresIn: this.refreshTokenExpiry as any
        });
    }

    verifyAccessToken = (token: string): JwtPayload => {
        return jwt.verify(token, this.accessTokenSecret) as JwtPayload;
    }

    verifyRefreshToken(token: string): JwtPayload {
        return jwt.verify(token, this.refreshTokenSecret) as JwtPayload;
    }

    generateTokenPair = (payload: JwtPayload) => {
        return {
            accessToken: this.generateAccessToken(payload),
            refreshToken: this.generateRefreshToken(payload),
        };
    }

}

export const tokenService = new TokenService()