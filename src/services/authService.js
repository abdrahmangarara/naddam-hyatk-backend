import User from "../models/User.js";

// Login user
export const loginUser = async (email, password) => {
    // Find the user by email
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Invalid email or password");
    }

    // Compare the provided password with the stored hashed password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        throw new Error("Invalid email or password");
    }
    return {
        _id: user._id,
        name: user.name,
        email: user.email,
    };
};

// Register user
export const registerUser = async (name, email, password) => {
    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error("User already exists");
    }

    // Create a new user
    const user = await User.create({ name, email, password });

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
    };
};

