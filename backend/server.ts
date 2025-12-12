import express, { Request, Response } from "express";
import cors from "cors";

import {
  getAllTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} from "./tasks";

const app = express();
app.use(cors());
app.use(express.json());

// === ROUTES ===

// GET all tasks
app.get("/tasks", (req: Request, res: Response) => {
  res.json(getAllTasks());
});

// GET one task
app.get("/tasks/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const task = getTask(id);

  if (!task) return res.status(404).json({ message: "Task not found" });

  res.json(task);
});

// POST create task
app.post("/tasks", (req: Request, res: Response) => {
  const { title, completed } = req.body;
  const created = createTask({ title, completed: !!completed });
  res.status(201).json(created);
});

// PUT update task
app.put("/tasks/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const updated = updateTask(id, req.body);

  if (!updated) return res.status(404).json({ message: "Task not found" });

  res.json(updated);
});

// DELETE task
app.delete("/tasks/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const ok = deleteTask(id);

  if (!ok) return res.status(404).json({ message: "Task not found" });

  res.json({ success: true });
});

// Start server
app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
