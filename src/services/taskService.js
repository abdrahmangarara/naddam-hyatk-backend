import Task from "../models/Task.js";

// Get tasks by user ID
export const getTasks = async (userId) => {
    const tasks = await Task.find({ user: userId });
    return tasks;
};

// Stats
export const getTaskStats = async (userId) => {
    const total= await Task.countDocuments({ user: userId });
    const done = await Task.countDocuments({
        user: userId,
        status: "done",
    });
    const doing = await Task.countDocuments({
        user: userId,
        status: "doing",
    });
    const todo = await Task.countDocuments({
        user: userId,
        status: "todo",
    });

    return {
        total,
        done,
        doing,
        todo,
    };
};

// Get recent tasks
export const getRecentTasks = async (userId, limitNumber) => {
    const tasks = await Task.find({ user: userId })
        .sort({ createdAt: -1 })
        .limit(limitNumber);
    return tasks;
};

// Get upcoming tasks
export const getUpcomingTasks = async (userId, limitNumber) => {
    const tasks = await Task.find({ user: userId, status: "todo" })
        .sort({ dueDate: 1 })
        .limit(limitNumber);
    return tasks;
};

// Get task by ID
export const getTaskById = async (taskId, userId) => {
    const task = await Task.findOne({ _id: taskId, user: userId });
    return task;
};

// Create a new task
export const createTask = async (data, userId) => {
    const task = await Task.create({
        ...data,
        user: userId,
    });
    return task;
};

// Update a task
export const updateTask = async (taskId, data, userId) => {
    const task = await Task.findOneAndUpdate(
        { _id: taskId, user: userId },
        data,
        { new: true },
    );
    return task;
};

// Delete a task
export const deleteTask = async (taskId, userId) => {
    const task = await Task.findOneAndDelete({ _id: taskId, user: userId });
    return task;
};
