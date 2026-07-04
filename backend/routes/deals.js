import { Router } from "express";
import { db, STAGES } from "../db.js";

export const dealsRouter = Router();

const dealSelect = `
  SELECT deals.*, companies.name AS company_name, contacts.name AS contact_name
  FROM deals
  LEFT JOIN companies ON companies.id = deals.company_id
  LEFT JOIN contacts ON contacts.id = deals.contact_id
`;

dealsRouter.get("/", (req, res) => {
  const deals = db.prepare(`${dealSelect} ORDER BY deals.created_at DESC`).all();
  res.json(deals);
});

dealsRouter.post("/", (req, res) => {
  const { title, value, stage, company_id, contact_id } = req.body;
  if (!title) return res.status(400).json({ error: "El título es obligatorio" });
  if (stage && !STAGES.includes(stage)) return res.status(400).json({ error: "Fase no válida" });

  const result = db.prepare(
    "INSERT INTO deals (title, value, stage, company_id, contact_id) VALUES (?, ?, ?, ?, ?)"
  ).run(title, value || 0, stage || "inicial", company_id || null, contact_id || null);

  res.status(201).json(db.prepare(`${dealSelect} WHERE deals.id = ?`).get(result.lastInsertRowid));
});

// Cambiar de fase (usado por el kanban al soltar una tarjeta)
dealsRouter.patch("/:id/stage", (req, res) => {
  const { stage } = req.body;
  if (!STAGES.includes(stage)) return res.status(400).json({ error: "Fase no válida" });

  db.prepare("UPDATE deals SET stage = ?, stage_changed_at = datetime('now') WHERE id = ?").run(stage, req.params.id);
  db.prepare("INSERT INTO activities (deal_id, type, note) VALUES (?, 'cambio_fase', ?)").run(req.params.id, `Movido a: ${stage}`);

  res.json(db.prepare(`${dealSelect} WHERE deals.id = ?`).get(req.params.id));
});

dealsRouter.put("/:id", (req, res) => {
  const { title, value, stage, company_id, contact_id } = req.body;
  db.prepare("UPDATE deals SET title = ?, value = ?, stage = ?, company_id = ?, contact_id = ? WHERE id = ?")
    .run(title, value, stage, company_id, contact_id, req.params.id);
  res.json(db.prepare(`${dealSelect} WHERE deals.id = ?`).get(req.params.id));
});

dealsRouter.delete("/:id", (req, res) => {
  db.prepare("DELETE FROM deals WHERE id = ?").run(req.params.id);
  res.status(204).end();
});
