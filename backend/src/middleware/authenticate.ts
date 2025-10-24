import type {Request, Response, NextFunction} from "express";
import { tokenService } from "../services/tokenService.ts";
import jwt from "jsonwebtoken";



export const authenticate = (req: Request, res: Response, next: NextFunction) : void => {
    try {
        const authHeader = req.headers.authorization;

        if(!authHeader?.startsWith('Bearer ')) {
            res.status(401).json({error: 'No token provided'})
            return;
        }

        const token = authHeader.substring(7);

        const decoded = tokenService.verifyAccessToken(token);

        (req as any).user = decoded;
        next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            res.status(401).json({ error: 'Token expired' });
            return;
        }
        if (error instanceof jwt.JsonWebTokenError) {
            res.status(401).json({ error: 'Invalid token' });
            return;
        }
        res.status(500).json({ error: 'Authentication failed' });
    }
}