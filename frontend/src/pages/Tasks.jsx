import { useEffect, useState } from "react";
import { CheckSquare, Calendar } from "lucide-react";
import { api } from "../api.js";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState(null);

  const load = () => api.tasks.list().then(setTasks).catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const toggle = async (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: t.done ? 0 : 1 } : t)));
    try {
      await api.tasks.toggle(id);
    } catch (e) {
      setError(e.message);
      load();
    }
  };

  if (error) return <div className="p-8 text-sm text-danger">{error}</div>;

  const pending = tasks.filter((t) => !t.done);
  const done = tasks.filter((t) => t.done);

  return (
    <div className="p-8 h-full overflow-y-auto">
      <h1 className="font-display text-2xl font-semibold text-ink mb-1">Tareas</h1>
      <p className="text-sm text-muted mb-6">{pending.length} pendientes · {done.length} completadas</p>

      <div className="flex flex-col gap-2 max-w-xl">
        {[...pending, ...done].map((t) => (
          <div
            key={t.id}
            onClick={() => toggle(t.id)}
            className={`flex items-center gap-3 px-4 py-3 bg-surface border border-border rounded-lg cursor-pointer ${t.done ? "opacity-55" : ""}`}
          >
            <div className={`w-4.5 h-4.5 rounded border-2 flex items-center justify-center shrink-0 ${t.done ? "border-success bg-success" : "border-muted/60"}`}>
              {!!t.done && <CheckSquare size={11} className="text-canvas" />}
            </div>
            <div className={`flex-1 text-sm font-medium text-ink ${t.done ? "line-through" : ""}`}>{t.title}</div>
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <Calendar size={12} /> {t.due_date || "Sin fecha"}
            </div>
          </div>
        ))}
        {tasks.length === 0 && <div className="text-sm text-muted">No hay tareas todavía.</div>}
      </div>
    </div>
  );
}
