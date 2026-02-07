const { json } = require("express");
const tasks = require("../modules/tasksModel");

// Get all Tasks

const getAllTask = (request, response) => {
    const query = request.query;

    // tasks should always be an array — even if empty

    if (!Array.isArray(tasks)) {
        return response.status(500).json({
            success: false,
            message: "Tasks Data Not Found",

            //   message: "Tasks storage is corrupted",
        });
    }

    if (Object.keys(query).length !== 0) {
        if (query.completed !== "true" && query.completed !== "false") {
            return response.status(400).json({
                success: false,
                message: "completed must be true or false",
            });
        }

        const isCompleted = query.completed === "true";

        const taskFilteredByStatus = tasks.filter(
            (task) => task.completed === isCompleted,
        );

        return response.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            count: taskFilteredByStatus.length,
            data: taskFilteredByStatus,
        });
    }

    // id is a date, so sorted by date of creation
    const sortedTasks = [...tasks].sort((a, b) => b.id - a.id);

    response.status(200).json({
        success: true,
        message: "Tasks fetched successfully",
        count: sortedTasks.length,
        data: sortedTasks,
    });
};

// Get Task by id

const getTaskById = (request, response) => {
    const taskId = request.params.id;

    const task = tasks.find((task) => task.id == taskId);

    if (!task) {
        return response.status(404).json({
            success: false,
            message: "Task not found",
        });
    }

    response.status(200).json({
        success: true,
        message: "Task fetched successfully",
        data: task,
    });
};

// Create Task
const createTask = (request, response) => {
    const { title, description, completed, priority } = request.body;

    const allowedPriorities = ["low", "medium", "high"];

    const task = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        completed: completed ?? false,
        priority: allowedPriorities.includes(priority) ? priority : "low",
        // priority: "low", // make sure intial task priority low

    };

    tasks.push(task);

    response.status(201).json({
        success: true,
        message: "Task created successfully",
        data: task,
    });
};

// Update Task
const updateTask = (request, response) => {
    const taskId = request.params.id;
    const { title, description, completed, priority } = request.body;

    const task = tasks.find((task) => task.id == taskId);

    if (!task) {
        return response.status(404).json({
            success: false,
            message: "Task not found",
        });
    }

    const allowedPriorities = ["low", "medium", "high"];

    task.title = title.trim();
    task.description = description.trim();
    task.completed = completed ?? task.completed;

    task.priority = allowedPriorities.includes(priority)
        ? priority
        : task.priority;

    response.status(200).json({
        success: true,
        message: "Task updated successfully",
        data: task,
    });
};

// Delete Task
const deleteTask = (request, response) => {
    const taskId = request.params.id;

    const index = tasks.findIndex((task) => task.id == taskId);

    if (index === -1) {
        return response.status(404).json({
            success: false,
            message: "Task not found",
        });
    }

    const deletedTask = tasks.splice(index, 1)[0];

    response.status(200).json({
        success: true,
        message: `Task with Id ${taskId} deleted successfully`,

    });
};

// filtering task based on priority level
const getTasksByPriority = (request, response) => {
  const level = request.params.level;

  const allowedPriorities = ["low", "medium", "high"];

  if (!allowedPriorities.includes(level)) {
    return response.status(400).json({
      success: false,
      message: "Priority must be low, medium, or high"
    });
  }

  const filteredTasks = tasks.filter(task => task.priority === level);

  response.status(200).json({
    success: true,
    message: `Tasks with priority ${level} fetched successfully`,
    count: filteredTasks.length,
    data: filteredTasks
  });
};


module.exports = {
    getAllTask,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    getTasksByPriority
};
