import express from "express";
import { login, register, verify } from "../controllers/authController.js";
import {
    validateLogin,
    validateRegister,
} from "../middlewares/authValidation.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Login route
router.post("/login", validateLogin, login);

// Register route
router.post("/register", validateRegister, register);

router.get("/verify", authMiddleware, verify);

export default router;
