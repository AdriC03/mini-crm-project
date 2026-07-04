import { Router } from "express";
import { db } from "../db.js";

export const tasksRouter = Router();

tasksRouter.get("/", (req, res) => {
  const tasks = db.prepare(`
    SELECT tasks.*, deals.title AS deal_title
    FROM tasks LEFT JOIN deals ON deals.id = tasks.deal_id
    ORDER BY tasks.done ASC, tasks.due_date ASC
  `).all();
  res.json(tasks);
});

tasksRouter.post("/", (req, res) => {
  const { title, due_date, deal_id } = req.body;
  if (!title) return res.status(400).json({ error: "El título es obligatorio" });
  const result = db.prepare("INSERT INTO tasks (title, due_date, deal_id) VALUES (?, ?, ?)")
    .run(title, due_date || null, deal_id || null);
  res.status(201).json(db.prepare("SELECT * FROM tasks WHERE id = ?").get(result.lastInsertRowid));
});

tasksRouter.patch("/:id/toggle", (req, res) => {
  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(req.params.id);
  if (!task) return res.status(404).json({ error: "Tarea no encontrada" });
  db.prepare("UPDATE tasks SET done = ? WHERE id = ?").run(task.done ? 0 : 1, req.params.id);
  res.json(db.prepare("SELECT * FROM tasks WHERE id = ?").get(req.params.id));
});

tasksRouter.delete("/:id", (req, res) => {
  db.prepare("DELETE FROM tasks WHERE id = ?").run(req.params.id);
  res.status(204).end();
});
