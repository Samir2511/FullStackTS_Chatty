import type {Request, Response, NextFunction} from "express";



export const authorize = (...allowedRoles: string[]) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        if (!(req as any).user) {
            res.status(401).json({
                error: "Authentication required",
                message: "You must be logged in to access this resource"
            });
            return;
        }

        const userRole = (req as any).user.role;
        if(!userRole) {
            res.status(401).json({
                error: "Access denied",
                message: "No role assigned to user"
            });
            return;
        }

        if(!allowedRoles.includes(userRole)) {
            res.status(403).json({
                error: 'Forbidden',
                message: `This resource requires one of the following roles: ${allowedRoles.join(', ')}`,
                requiredRoles: allowedRoles,
                userRole
            });
            return;
        }

        next();
    };
};