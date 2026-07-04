import { useEffect, useState } from "react";
import { Search, Building2, ChevronRight } from "lucide-react";
import { api } from "../api.js";

function Avatar({ name }) {
  const initials = name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-dark text-canvas flex items-center justify-center text-xs font-semibold shrink-0">
      {initials}
    </div>
  );
}

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    api.contacts.list().then(setContacts).catch((e) => setError(e.message));
  }, []);

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      (c.company_name || "").toLowerCase().includes(query.toLowerCase())
  );

  if (error) return <div className="p-8 text-sm text-danger">{error}</div>;

  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="flex justify-between items-end mb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink mb-1">Contactos</h1>
          <p className="text-sm text-muted">{contacts.length} contactos en cartera</p>
        </div>
      </div>

      <div className="relative mb-4 max-w-xs">
        <Search size={15} className="absolute left-3 top-2.5 text-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nombre o empresa..."
          className="w-full pl-8.5 pr-3 py-2 rounded-lg border border-border text-sm outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        {filtered.map((c, i) => (
          <div
            key={c.id}
            className={`flex items-center gap-3.5 px-4.5 py-3 ${i < filtered.length - 1 ? "border-b border-border/60" : ""}`}
          >
            <Avatar name={c.name} />
            <div className="flex-1">
              <div className="text-sm font-semibold text-ink">{c.name}</div>
              <div className="text-xs text-muted flex items-center gap-1">
                <Building2 size={11} /> {c.company_name || "Sin empresa"}
              </div>
            </div>
            <div className="text-xs text-muted">{c.email}</div>
            <ChevronRight size={16} className="text-border" />
          </div>
        ))}
        {filtered.length === 0 && <div className="p-6 text-sm text-muted text-center">Sin resultados</div>}
      </div>
    </div>
  );
}
