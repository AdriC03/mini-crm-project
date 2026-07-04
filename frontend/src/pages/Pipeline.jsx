import { useEffect, useState } from "react";
import { api } from "../api.js";
import { euro, STAGES, STAGE_HEAT_COLOR } from "../format.js";

function DealCard({ deal, onDragStart }) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, deal.id)}
      className="bg-surface border border-border rounded-lg px-3.5 py-3 mb-2.5 cursor-grab"
      style={{ borderLeft: `3px solid ${STAGE_HEAT_COLOR[deal.stage]}` }}
    >
      <div className="text-sm font-semibold text-ink mb-0.5">{deal.company_name || "Sin empresa"}</div>
      <div className="text-xs text-muted mb-2.5">{deal.contact_name || "Sin contacto"}</div>
      <div className="flex justify-between items-center">
        <span className="font-mono text-sm font-semibold text-primary-dark">{euro(deal.value)}</span>
        <span className="text-[10px] text-muted">#{deal.id}</span>
      </div>
    </div>
  );
}

export default function Pipeline() {
  const [deals, setDeals] = useState([]);
  const [dragId, setDragId] = useState(null);
  const [error, setError] = useState(null);

  const load = () => api.deals.list().then(setDeals).catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const onDrop = async (stage) => {
    if (dragId == null) return;
    // actualización optimista
    setDeals((prev) => prev.map((d) => (d.id === dragId ? { ...d, stage } : d)));
    try {
      await api.deals.setStage(dragId, stage);
    } catch (e) {
      setError(e.message);
      load();
    }
    setDragId(null);
  };

  if (error) return <div className="p-8 text-sm text-danger">{error}</div>;

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-5">
        <h1 className="font-display text-2xl font-semibold text-ink mb-1">Pipeline de ventas</h1>
        <p className="text-sm text-muted">Arrastra una tarjeta para cambiarla de fase</p>
      </div>

      <div className="flex gap-4 flex-1 overflow-x-auto">
        {STAGES.map((stage) => {
          const items = deals.filter((d) => d.stage === stage.id);
          const total = items.reduce((sum, d) => sum + d.value, 0);
          return (
            <div
              key={stage.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDrop(stage.id)}
              className="min-w-[250px] flex flex-col"
            >
              <div className="pb-2.5 mb-3" style={{ borderBottom: `2px solid ${STAGE_HEAT_COLOR[stage.id]}` }}>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-bold text-ink">{stage.label}</span>
                  <span className="font-mono text-xs text-muted">{items.length}</span>
                </div>
                <div className="font-mono text-xs text-muted mt-0.5">{euro(total)}</div>
              </div>
              <div>
                {items.map((deal) => (
                  <DealCard key={deal.id} deal={deal} onDragStart={(e, id) => setDragId(id)} />
                ))}
                {items.length === 0 && (
                  <div className="text-xs text-muted italic px-1 py-3">Sin oportunidades</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
