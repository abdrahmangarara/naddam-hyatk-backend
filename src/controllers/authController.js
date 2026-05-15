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
            data: {
                token,
                user,
            },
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
            data: {
                token,
                user,
            },
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
