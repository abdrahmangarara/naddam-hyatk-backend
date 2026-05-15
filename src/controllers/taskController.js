import {
    getTasksByUserId,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
} from "../services/taskService.js";

// Get tasks controller
export const getTasksController = async (req, res) => {
    try {
        const userId = req.user.id;

        const tasks = await getTasksByUserId(userId);

        if (tasks.length === 0) {
            return res.status(404).json({ message: "No tasks found" });
        }

        res.status(200).json({
            success: true,
            message: "Tasks retrieved successfully",
            data: tasks,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Get task controller
export const getTaskController = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await getTaskById(id, req.user.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({
            success: true,
            message: "Task retrieved successfully",
            data: task,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Create task controller
export const createTaskController = async (req, res) => {
    try {
        const task = await createTask(req.body, req.user.id);

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Update task controller
export const updateTaskController = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await updateTask(id, req.body, req.user.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Delete task controller
export const deleteTaskController = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await deleteTask(id, req.user.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully",
            data: task,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
