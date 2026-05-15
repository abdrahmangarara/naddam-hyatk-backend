import { verifyToken } from "../services/tokenService.js";

// Authentication middleware
export const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check if the Authorization header is present and starts with "Bearer "
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res
            .status(401)
            .json({ success: false, message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    // Verify the token
    try {
        const decoded = verifyToken(token);

        req.user = decoded;
        next();
    } catch (error) {
        return res
            .status(401)
            .json({ success: false, message: "Invalid token" });
    }
};
