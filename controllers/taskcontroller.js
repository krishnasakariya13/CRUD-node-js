
const taskService = require("../service/taskservice");
const sendResponse = require("../utils/response");

exports.addtasks = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        if (!title || typeof title !== "string" || title.trim() === "") {
            return sendResponse(res, 400, false, "title is required");
        }
        if (!description) {
            return sendResponse(res, 400, false, "description is required");
        }

        const newTask = await taskService.addTask(title, description);
        return sendResponse(res, 201, true, "Task created successfully", newTask);

    } catch (err) {
        next(err);
    }
};

exports.getAllTasks = async (req, res, next) => {
  try {
    const { completed } = req.query;
    const tasks = await taskService.getAllTasks(completed);

    if (tasks.length === 0) {
      return sendResponse(
        res,
        200,
        true,
        completed === "true"
          ? "No completed tasks found"
          : completed === "false"
          ? "No pending tasks found"
          : "No tasks found",
        []
      );
    }

    let successMessage;
    if (completed === "true") {
      successMessage = "Completed tasks fetched successfully";
    } else if (completed === "false") {
      successMessage = "Pending tasks fetched successfully";
    } else {
      successMessage = "All tasks fetched successfully";
    }
    return sendResponse(res, 200, true, successMessage, tasks);
  } catch (err) {
    next(err);
  }
};


exports.getTaskById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const task = await taskService.getTaskById(id);

        if (!task) return sendResponse(res, 404, false, "task not found");

        const taskWithMessage = {
            ...task,
            statusMessage: task.completed ? "Task is completed" : "Task is still pending"
        };

        return sendResponse(res, 200, true, "task fetched successfully", taskWithMessage);
    } catch (err) {
        next(err);
    }
};

exports.updateTask = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        const updatedTask = await taskService.updateTask(req.params.id, {title, description});

        if (!updatedTask) return sendResponse(res, 404, false, "task not found");

        return sendResponse(res, 200, true, "Task updated successfully", updatedTask);
    } catch (err) {
        next(err);
    }
};

exports.deleteTask = async (req, res, next) => {
    try {
        const deleted = await taskService.deleteTask(req.params.id);

        if (!deleted) return sendResponse(res, 404, false, "task not found");

        return sendResponse(res, 200, true, "Task deleted successfully", deleted);
    } catch (err) {
        next(err);
    }
};

exports.markTaskcompleted = async (req, res, next) => {
    try {
        const task = await taskService.markTaskCompleted(req.params.id);

        if (!task) return sendResponse(res, 404, false, "task not found");

        return sendResponse(res, 200, true, "Task marked as completed", task);
    } catch (err) {
        next(err);
    }
};
