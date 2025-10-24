import express from "express"
import authController from "../controllers/auth.controller.ts";
import { authenticate } from "../middleware/authenticate.ts";

const router = express.Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authenticate ,authController.logout);
router.post("/refresh", authController.refresh);
router.put("/update-profile", authenticate ,authController.updateProfile);
router.get("/check", authenticate, authController.checkAuth);



export default router;