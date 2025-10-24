import AuthService from "../services/authService.ts";
class AuthController {
    authService = new AuthService();
    register = async (req, res) => {
        const { name, email, password } = req.body;
        try {
            const newUser = await this.authService.register({ name, email, password }, res);
            res.status(201).json(newUser);
        }
        catch (error) {
            const errorMessage = error.message;
            return res.status(400).json({
                error: errorMessage,
            });
        }
    };
    login = async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await this.authService.login(email, password, res);
            res.status(200).json(user);
        }
        catch (error) {
            const errorMessage = error.message;
            return res.status(400).json({
                error: errorMessage,
            });
        }
    };
    logout = async (req, res) => {
        try {
            await this.authService.logout(req, res);
            res.status(200).json({ message: "Logged out successfully" });
        }
        catch (error) {
            const errorMessage = error.message;
            return res.status(400).json({
                error: errorMessage,
            });
        }
    };
    refresh = async (req, res) => {
        try {
            const accessToken = await this.authService.refresh(req, res);
            res.status(200).json({ accessToken: accessToken });
        }
        catch (error) {
            const errorMessage = error.message;
            return res.status(400).json({
                error: errorMessage,
            });
        }
    };
    updateProfile = async (req, res) => {
        try {
            const { profilePic } = req.body;
            const userId = req.user.userId;
            const updatedUser = await this.authService.updateProfile(profilePic, userId);
            res.status(200).json(updatedUser);
        }
        catch (error) {
            const errorMessage = error.message;
            return res.status(400).json({
                error: errorMessage,
            });
        }
    };
    checkAuth = (req, res) => {
        try {
            res.status(200).json(req.user);
        }
        catch (error) {
            const errorMessage = error.message;
            return res.status(500).json({
                error: errorMessage,
            });
        }
    };
}
export default new AuthController();
