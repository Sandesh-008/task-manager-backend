const express = require("express");
const router = express.Router();

const { createTask, getTask, deleteTask, updateTask} = require("../controllers/taskController");

// CREATE TASK
router.post("/", createTask);

// GET TASKS
router.get("/", getTask);

//DELETE TASKS
router.delete("/:id", deleteTask)

//UPDATE TASKS
router.put("/:id", updateTask);

module.exports = router;