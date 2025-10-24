import express from "express";
import { authenticate } from "../middleware/authenticate.ts";
import messageController from "../controllers/message.controller.ts";

const router = express.Router();

router.get("/users", authenticate, messageController.getUsersForSidebar);
router.get("/:id", authenticate, messageController.getMessages);
router.post("/send/:id", authenticate, messageController.sendMessage);


export default router;