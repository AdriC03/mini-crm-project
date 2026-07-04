import { LayoutDashboard, KanbanSquare, Users, CheckSquare, Flame, LogOut } from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Panel general", icon: LayoutDashboard },
  { id: "pipeline", label: "Pipeline", icon: KanbanSquare },
  { id: "contacts", label: "Contactos", icon: Users },
  { id: "tasks", label: "Tareas", icon: CheckSquare },
];

export default function Sidebar({ active, onChange, onLogout }) {
  return (
    <aside className="w-52 bg-ink flex flex-col shrink-0 p-3">
      <div className="flex items-center gap-2 px-2 mb-6">
        <div className="w-6.5 h-6.5 rounded-md bg-primary flex items-center justify-center">
          <Flame size={14} className="text-canvas" />
        </div>
        <span className="font-display text-lg font-semibold text-canvas">Zócalo CRM</span>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`flex items-center gap-3 w-full px-3.5 py-2.5 rounded-lg text-sm font-medium text-left transition-colors ${
              active === id ? "bg-white/10 text-canvas" : "text-muted hover:text-canvas hover:bg-white/5"
            }`}
          >
            <Icon size={17} strokeWidth={2} />
            <span className="flex-1">{label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-3 border-t border-white/10 flex items-center gap-2.5 px-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-canvas text-xs font-semibold font-sans">
          MI
        </div>
        <div className="flex-1">
          <div className="text-xs font-semibold text-canvas">Marta Ibáñez</div>
          <div className="text-[11px] text-muted">Account Manager</div>
        </div>
        <button onClick={onLogout} title="Cerrar sesión" className="text-muted hover:text-canvas">
          <LogOut size={15} />
        </button>
      </div>
    </aside>
  );
}
