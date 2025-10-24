import jwt from "jsonwebtoken"
import type {Request, Response, NextFunction} from "express"

// export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
//         const token = req.header("Authorization")?.split(" ")[1];
//         if(!token) return res.sendStatus(401);

//         try {
//             const decoded = jwt.decode(token, process.env.JWT_ACCESS_SECRET as string);
//             (req as any).userId = (decoded as any).userId;
//         } catch (error) {
//             res.sendStatus(403);
//         }
// }


// export const generateToken = (userId: string, res: Response) : string => {
//     const token = jwt.sign({userId}, process.env.JWT_SECRET as string,
//         {expiresIn: "7d"}
//     );

//     res.cookie("jwt", token, {
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//         httpOnly: true,
//         sameSite: "strict",
//         secure: process.env.NODE_ENV !== "development"
//     });

//     return token;
// }