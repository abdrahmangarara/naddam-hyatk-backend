import Task from "../models/Task.js";

// Get tasks by user ID
export const getTasksByUserId = async (userId) => {
    const tasks = await Task.find({ user: userId });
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
