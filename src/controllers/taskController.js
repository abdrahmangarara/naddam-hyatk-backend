import {
    getTasks,
    getTaskStats,
    getRecentTasks,
    getUpcomingTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
} from "../services/taskService.js";

// Get tasks controller
export const getTasksController = async (req, res) => {
    try {
        const userId = req.user.id;

        const tasks = await getTasks(userId);

        if (tasks.length === 0) {
            return res
                .status(200)
                .json({ success: true, message: "No tasks found", tasks: [] });
        }

        res.status(200).json({
            success: true,
            message: "Tasks retrieved successfully",
            tasks,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Stats controller
export const getTaskStatsController = async (req, res) => {
    try {
        const userId = req.user.id;

        const stats = await getTaskStats(userId);

        res.status(200).json({
            success: true,
            message: "Stats retrieved successfully",
            stats,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Get recent tasks controller
export const getRecentTasksController = async (req, res) => {
    try {
        const userId = req.user.id;
        const number = parseInt(req.query.limit) || 4;

        const tasks = await getRecentTasks(userId, number);

        if (tasks.length === 0) {
            return res
                .status(200)
                .json({
                    success: true,
                    message: "No recent tasks found",
                    tasks: [],
                });
        }

        res.status(200).json({
            success: true,
            message: "Recent tasks retrieved successfully",
            tasks,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Get upcoming tasks controller
export const getUpcomingTasksController = async (req, res) => {
    try {
        const userId = req.user.id;
        const limitNumber = parseInt(req.query.limit) || 3;

        const tasks = await getUpcomingTasks(userId, limitNumber);

        if (tasks.length === 0) {
            return res
                .status(200)
                .json({
                    success: true,
                    message: "No upcoming tasks found",
                    tasks: [],
                });
        }

        res.status(200).json({
            success: true,
            message: "Upcoming tasks retrieved successfully",
            tasks,
        });
    }catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
}

// Get task controller
export const getTaskController = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await getTaskById(id, req.user.id);

        if (!task) {
            return res
                .status(404)
                .json({ success: false, message: "Task not found" });
        }
        res.status(200).json({
            success: true,
            message: "Task retrieved successfully",
            task,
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
            task,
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
            return res
                .status(404)
                .json({ success: false, message: "Task not found" });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task,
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
            task,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
