import { loginUser, registerUser } from "../services/authService.js";

import { generateToken } from "../services/tokenService.js";

// Login controller
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await loginUser(email, password);

        const token = generateToken({ id: user._id, email: user.email });

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Register controller
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const user = await registerUser(name, email, password);

        const token = generateToken({ id: user._id, email: user.email });

        res.status(201).json({
            success: true,
            message: "Registration successful",
            token,
            user,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Verify controller
export const verify = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Token is valid",
    });
};
