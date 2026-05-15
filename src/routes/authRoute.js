import express from "express";
import { login, register } from "../controllers/authController.js";
import {
    validateLogin,
    validateRegister,
} from "../middlewares/authValidation.js";

const router = express.Router();

// Login route
router.post("/login", validateLogin, login);

// Register route
router.post("/register", validateRegister, register);

export default router;
