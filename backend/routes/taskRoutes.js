const express = require('express');
const { isUser } = require('../middlewares/isUser');
const { createTask, getTask, updateTask, deleteTask } = require('../controllers/taskController');

const router = express.Router();

router.post("/create", isUser, createTask);
router.get("/get", isUser, getTask);
router.put("/update", isUser, updateTask);
router.delete("/delete", isUser, deleteTask);

module.exports = router;