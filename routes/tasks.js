import express from "express";
import { createTask, getAllTasks } from "../db/queries/tasks.js";

const router = express.Router();

// POST /tasks
router.post("/", async (req, res) => {
  try {
    const task = await createTask(req.body);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET /tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await getAllTasks();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
