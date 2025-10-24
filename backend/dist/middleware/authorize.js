export const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            res.status(401).json({
                error: "Authentication required",
                message: "You must be logged in to access this resource"
            });
            return;
        }
        const userRole = req.user.role;
        if (!userRole) {
            res.status(401).json({
                error: "Access denied",
                message: "No role assigned to user"
            });
            return;
        }
        if (!allowedRoles.includes(userRole)) {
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
