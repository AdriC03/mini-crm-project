import { Router } from "express";
import { db } from "../db.js";

export const companiesRouter = Router();

companiesRouter.get("/", (req, res) => {
  const companies = db.prepare("SELECT * FROM companies ORDER BY name").all();
  res.json(companies);
});

companiesRouter.get("/:id", (req, res) => {
  const company = db.prepare("SELECT * FROM companies WHERE id = ?").get(req.params.id);
  if (!company) return res.status(404).json({ error: "Empresa no encontrada" });
  res.json(company);
});

companiesRouter.post("/", (req, res) => {
  const { name, sector, website } = req.body;
  if (!name) return res.status(400).json({ error: "El nombre es obligatorio" });
  const result = db.prepare("INSERT INTO companies (name, sector, website) VALUES (?, ?, ?)").run(name, sector || null, website || null);
  res.status(201).json(db.prepare("SELECT * FROM companies WHERE id = ?").get(result.lastInsertRowid));
});

companiesRouter.put("/:id", (req, res) => {
  const { name, sector, website } = req.body;
  db.prepare("UPDATE companies SET name = ?, sector = ?, website = ? WHERE id = ?").run(name, sector, website, req.params.id);
  res.json(db.prepare("SELECT * FROM companies WHERE id = ?").get(req.params.id));
});

companiesRouter.delete("/:id", (req, res) => {
  db.prepare("DELETE FROM companies WHERE id = ?").run(req.params.id);
  res.status(204).end();
});
