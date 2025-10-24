import type { Request, Response } from "express";
import AuthService from "../services/authService.ts";



class AuthController {
    private authService: AuthService = new AuthService();

    register = async (req: Request, res: Response) => {
        const {name, email, password} = req.body;
        try {
            const newUser = await this.authService.register({name, email, password}, res);
            res.status(201).json(newUser);
            
        } catch (error) {
            const errorMessage = (error as Error).message;
            return res.status(400).json({
            error: errorMessage,
      });
        }
    }

    login = async (req: Request, res: Response) => {
        try {
            const {email, password} = req.body;
            const user = await this.authService.login(email, password, res); 
            res.status(200).json(user);
        } catch (error) {
            const errorMessage = (error as Error).message;
            return res.status(400).json({
            error: errorMessage,
        });
        }
    }

    logout = async (req: Request, res: Response) => {
        try {
            await this.authService.logout(req, res);
            res.status(200).json({ message: "Logged out successfully" });
        } catch (error) {
            const errorMessage = (error as Error).message;
                return res.status(400).json({
                error: errorMessage,
            });
        }
    }

    refresh = async (req: Request, res: Response) => {
        try {
            const accessToken = await this.authService.refresh(req, res);
            res.status(200).json({accessToken: accessToken});
        } catch (error) {
            const errorMessage = (error as Error).message;
                return res.status(400).json({
                error: errorMessage,
            });
        }
    }

    updateProfile = async (req: Request, res: Response) => {
        try {
            const {profilePic} = req.body;
            const userId = (req as any).user.userId

            const updatedUser = await this.authService.updateProfile(profilePic, userId);
            
            res.status(200).json(updatedUser);
        } catch (error) {
            const errorMessage = (error as Error).message;
                return res.status(400).json({
                error: errorMessage,
            });
        }
    }

    checkAuth = (req: Request, res: Response) => {
        try {
            res.status(200).json((req as any).user)
        } catch (error) {
            const errorMessage = (error as Error).message;
                return res.status(500).json({
                error: errorMessage,
            });
        }
    }
}

export default new AuthController();