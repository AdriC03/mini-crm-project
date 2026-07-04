import { useEffect, useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { api } from "../api.js";
import StatCard from "../components/StatCard.jsx";
import { euro, STAGES } from "../format.js";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.dashboard.summary().then(setSummary).catch((e) => setError(e.message));
  }, []);

  if (error) {
    return (
      <div className="p-8 font-sans text-sm text-danger">
        No se pudo cargar el panel: {error}. ¿Está el backend corriendo en el puerto 4000?
      </div>
    );
  }

  if (!summary) {
    return <div className="p-8 font-sans text-sm text-muted">Cargando panel…</div>;
  }

  const byStageMap = Object.fromEntries(summary.byStage.map((s) => [s.stage, s]));
  const chartData = STAGES.map((s) => ({
    fase: s.label.replace("Cerrado · ", ""),
    valor: byStageMap[s.id]?.total || 0,
  }));

  return (
    <div className="p-8 overflow-y-auto h-full">
      <h1 className="font-display text-2xl font-semibold text-ink mb-1">Panel general</h1>
      <p className="text-sm text-muted mb-6">Resumen del pipeline actual</p>

      <div className="flex gap-3.5 flex-wrap mb-7">
        <StatCard label="Pipeline abierto" value={euro(summary.openPipeline)} sub="Oportunidades activas" />
        <StatCard label="Cerrado (ganado)" value={euro(summary.wonValue)} sub={`${summary.wonCount} acuerdos`} />
        <StatCard label="Tasa de conversión" value={`${summary.conversionRate}%`} sub="sobre el total" subColor="text-muted" />
      </div>

      <div className="bg-surface border border-border rounded-xl p-5">
        <div className="text-sm font-semibold text-ink mb-1">Valor por fase</div>
        <div className="text-xs text-muted mb-3">Distribución del pipeline actual</div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData}>
            <CartesianGrid stroke="#E4E1D8" vertical={false} />
            <XAxis dataKey="fase" tick={{ fontSize: 11, fill: "#7C8C86" }} axisLine={{ stroke: "#E4E1D8" }} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#7C8C86" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
            <Tooltip formatter={(v) => euro(v)} contentStyle={{ fontSize: 12.5, border: "1px solid #E4E1D8", borderRadius: 8 }} />
            <Bar dataKey="valor" fill="#1F6F5C" radius={[4, 4, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
