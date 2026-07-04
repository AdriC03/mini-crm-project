import { Router } from "express";
import { db } from "../db.js";

export const dashboardRouter = Router();

dashboardRouter.get("/summary", (req, res) => {
  const openPipeline = db.prepare(
    "SELECT COALESCE(SUM(value), 0) AS total FROM deals WHERE stage NOT IN ('ganado', 'perdido')"
  ).get().total;

  const won = db.prepare(
    "SELECT COUNT(*) AS count, COALESCE(SUM(value), 0) AS total FROM deals WHERE stage = 'ganado'"
  ).get();

  const totalDeals = db.prepare("SELECT COUNT(*) AS count FROM deals").get().count;
  const conversionRate = totalDeals ? Math.round((won.count / totalDeals) * 100) : 0;

  const byStage = db.prepare(`
    SELECT stage, COUNT(*) AS count, COALESCE(SUM(value), 0) AS total
    FROM deals GROUP BY stage
  `).all();

  res.json({
    openPipeline,
    wonCount: won.count,
    wonValue: won.total,
    conversionRate,
    byStage,
  });
});
