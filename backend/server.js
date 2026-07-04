import "dotenv/config";
import express from "express";
import cors from "cors";
import { authRouter } from "./routes/auth.js";
import { companiesRouter } from "./routes/companies.js";
import { contactsRouter } from "./routes/contacts.js";
import { dealsRouter } from "./routes/deals.js";
import { tasksRouter } from "./routes/tasks.js";
import { dashboardRouter } from "./routes/dashboard.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173").split(",");
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Login público; todo lo demás bajo /api requiere un token válido
app.use("/api/auth", authRouter);
app.use("/api/companies", requireAuth, companiesRouter);
app.use("/api/contacts", requireAuth, contactsRouter);
app.use("/api/deals", requireAuth, dealsRouter);
app.use("/api/tasks", requireAuth, tasksRouter);
app.use("/api/dashboard", requireAuth, dashboardRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(PORT, () => {
  console.log(`API del mini-CRM escuchando en http://localhost:${PORT}`);
});

