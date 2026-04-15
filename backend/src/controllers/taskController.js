const Task = require("../models/Task");

const createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const task = await Task.create({
      title,
      description,
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Task created",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      message: "Tasks fetched",
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

const getAllTasksForAdmin = async (req, res, next) => {
  try {
    const tasks = await Task.find({}).populate("user", "name email role").sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      message: "All tasks fetched for admin",
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    if (task.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      res.status(403);
      throw new Error("Forbidden: cannot access this task");
    }

    res.status(200).json({
      success: true,
      message: "Task fetched",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Forbidden: can only update your own tasks");
    }

    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    await task.save();

    res.status(200).json({
      success: true,
      message: "Task updated",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    const canDelete = req.user.role === "admin" || task.user.toString() === req.user._id.toString();
    if (!canDelete) {
      res.status(403);
      throw new Error("Forbidden: cannot delete this task");
    }

    await task.deleteOne();
    res.status(200).json({
      success: true,
      message: "Task deleted",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getAllTasksForAdmin,
  getTaskById,
  updateTask,
  deleteTask,
};
