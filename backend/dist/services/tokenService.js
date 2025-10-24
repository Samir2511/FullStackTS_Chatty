import jwt from "jsonwebtoken";
export class TokenService {
    accessTokenSecret;
    refreshTokenSecret;
    accessTokenExpiry = '15m';
    refreshTokenExpiry = '7d';
    constructor() {
        if (!process.env.JWT_ACCESS_SECRET || !process.env.JWT_REFRESH_SECRET) {
            throw new Error("JWT secrets are not defined in environment variables!");
        }
        this.accessTokenSecret = process.env.JWT_ACCESS_SECRET;
        this.refreshTokenSecret = process.env.JWT_REFRESH_SECRET;
    }
    generateAccessToken = (payload) => {
        return jwt.sign(payload, this.accessTokenSecret, {
            expiresIn: this.accessTokenExpiry,
        });
    };
    generateRefreshToken(payload) {
        return jwt.sign(payload, this.refreshTokenSecret, {
            expiresIn: this.refreshTokenExpiry
        });
    }
    verifyAccessToken = (token) => {
        return jwt.verify(token, this.accessTokenSecret);
    };
    verifyRefreshToken(token) {
        return jwt.verify(token, this.refreshTokenSecret);
    }
    generateTokenPair = (payload) => {
        return {
            accessToken: this.generateAccessToken(payload),
            refreshToken: this.generateRefreshToken(payload),
        };
    };
}
export const tokenService = new TokenService();
