const asyncHandler = require("express-async-handler");
const Task = require("../models/Task");

// ================= CREATE =================
const createTask = asyncHandler(async (req, res) => {
  const { title } = req.body;

  if (!title) {
    res.status(400);
    throw new Error("Title is required");
  }

  const task = await Task.create({ title });

  res.status(201).json({
    message: "Task created successfully",
    data: task,
  });
});

// ================= GET =================
const getTask = asyncHandler(async (req, res) => {
  const tasks = await Task.find();
  res.status(200).json(tasks);
});

// ================= DELETE =================
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  res.json({ message: "Task Deleted Successfully!" });
});

// ================= UPDATE =================
const updateTask = asyncHandler(async (req, res) => {
  const { title } = req.body;

  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    { title },
    { new: true, runValidators: true }
  );

  if (!updatedTask) {
    res.status(404);
    throw new Error("Task not found");
  }

  res.json({
    message: "Task updated Successfully!",
    data: updatedTask,
  });
});

module.exports = {
  createTask,
  getTask,
  deleteTask,
  updateTask,
};