// Constants for valid status/Priorities values
const validStatuses = ["todo", "doing", "done"];
const validPriorities = ["low", "medium", "high"];

// Validate task data
export const validateTaskCreate = (req, res, next) => {
    const { title, description, status, priority, dueDate } = req.body;

    // Check if title is provided
    if (!title || title.trim() === "") {
        return res
            .status(400)
            .json({ success: false, message: "Title is required" });
    }

    // Validate status
    if (status !== undefined && !validStatuses.includes(status)) {
        return res
            .status(400)
            .json({ success: false, message: "Invalid status value" });
    }

    // Validate priority
    if (priority !== undefined && !validPriorities.includes(priority)) {
        return res
            .status(400)
            .json({ success: false, message: "Invalid priority value" });
    }

    // Validate due date
    if (dueDate !== undefined && isNaN(Date.parse(dueDate))) {
        return res
            .status(400)
            .json({ success: false, message: "Invalid due date format" });
    }

    next();
};

// Validate task update data
export const validateTaskUpdate = (req, res, next) => {
    const { title, description, status, priority, dueDate } = req.body;

    // Body should not be empty
    if (title === undefined && !description && !status && !priority && !dueDate) {
        return res
            .status(400)
            .json({ message: "At least one field is required for update" });
    }

    // Validate title
    if (title !== undefined && title.trim() === "") {
        return res
            .status(400)
            .json({ success: false, message: "Title cannot be empty" });
    }

    // Validate status
    if (status !== undefined && !validStatuses.includes(status)) {
        return res
            .status(400)
            .json({ success: false, message: "Invalid status value" });
    }

    // Validate priority
    if (priority !== undefined && !validPriorities.includes(priority)) {
        return res
            .status(400)
            .json({ success: false, message: "Invalid priority value" });
    }

    // Validate due date
    if (dueDate !== undefined && isNaN(Date.parse(dueDate))) {
        return res
            .status(400)
            .json({ success: false, message: "Invalid due date format" });
    }

    next();
};
