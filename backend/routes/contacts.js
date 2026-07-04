import { Router } from "express";
import { db } from "../db.js";

export const contactsRouter = Router();

contactsRouter.get("/", (req, res) => {
  const contacts = db.prepare(`
    SELECT contacts.*, companies.name AS company_name
    FROM contacts
    LEFT JOIN companies ON companies.id = contacts.company_id
    ORDER BY contacts.name
  `).all();
  res.json(contacts);
});

contactsRouter.get("/:id", (req, res) => {
  const contact = db.prepare(`
    SELECT contacts.*, companies.name AS company_name
    FROM contacts LEFT JOIN companies ON companies.id = contacts.company_id
    WHERE contacts.id = ?
  `).get(req.params.id);
  if (!contact) return res.status(404).json({ error: "Contacto no encontrado" });
  res.json(contact);
});

contactsRouter.post("/", (req, res) => {
  const { name, email, phone, company_id } = req.body;
  if (!name) return res.status(400).json({ error: "El nombre es obligatorio" });
  const result = db.prepare("INSERT INTO contacts (name, email, phone, company_id) VALUES (?, ?, ?, ?)")
    .run(name, email || null, phone || null, company_id || null);
  res.status(201).json(db.prepare("SELECT * FROM contacts WHERE id = ?").get(result.lastInsertRowid));
});

contactsRouter.put("/:id", (req, res) => {
  const { name, email, phone, company_id } = req.body;
  db.prepare("UPDATE contacts SET name = ?, email = ?, phone = ?, company_id = ? WHERE id = ?")
    .run(name, email, phone, company_id, req.params.id);
  res.json(db.prepare("SELECT * FROM contacts WHERE id = ?").get(req.params.id));
});

contactsRouter.delete("/:id", (req, res) => {
  db.prepare("DELETE FROM contacts WHERE id = ?").run(req.params.id);
  res.status(204).end();
});
