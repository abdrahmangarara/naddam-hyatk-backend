import express from "express";
import {
    getTasksController,
    getTaskController,
    createTaskController,
    updateTaskController,
    deleteTaskController,
} from "../controllers/taskController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {
    validateTaskCreate,
    validateTaskUpdate,
} from "../middlewares/taskValidation.js";

const router = express.Router();

// Get tasks route
router.get("/tasks", authMiddleware, getTasksController);

// Get task route
router.get("/tasks/:id", authMiddleware, getTaskController);

// Create task route
router.post("/tasks", authMiddleware, validateTaskCreate, createTaskController);

// Update task route
router.put(
    "/tasks/:id",
    authMiddleware,
    validateTaskUpdate,
    updateTaskController,
);

// Delete task route
router.delete("/tasks/:id", authMiddleware, deleteTaskController);

export default router;
