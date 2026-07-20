import express from "express";
import {
    getTasksController,
    getTaskStatsController,
    getRecentTasksController,
    getUpcomingTasksController,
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
router.get("", authMiddleware, getTasksController);

// Get task stats route
router.get("/stats", authMiddleware, getTaskStatsController);

// Get recent tasks route
router.get("/recent", authMiddleware, getRecentTasksController);

// Get upcoming tasks route
router.get("/upcoming", authMiddleware, getUpcomingTasksController);

// Get task route
router.get("/:id", authMiddleware, getTaskController);

// Create task route
router.post("", authMiddleware, validateTaskCreate, createTaskController);

// Update task route
router.put("/:id", authMiddleware, validateTaskUpdate, updateTaskController);

// Delete task route
router.delete("/:id", authMiddleware, deleteTaskController);

export default router;
