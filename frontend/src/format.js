export const euro = (n) =>
  Number(n || 0).toLocaleString("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export const STAGES = [
  { id: "inicial", label: "Contacto inicial" },
  { id: "cualificado", label: "Cualificado" },
  { id: "propuesta", label: "Propuesta" },
  { id: "negociacion", label: "Negociación" },
  { id: "ganado", label: "Cerrado · Ganado" },
];

export const STAGE_HEAT_COLOR = {
  inicial: "#7C8C86",
  cualificado: "#3D8F6C",
  propuesta: "#1F6F5C",
  negociacion: "#D98E2C",
  ganado: "#C9743B",
};
