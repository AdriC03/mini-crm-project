import { db, STAGES } from "./db.js";

const companies = [
  { name: "Nortex Solutions", sector: "Tecnología", website: "nortexsolutions.example" },
  { name: "Vertex Ibérica", sector: "Consultoría", website: "vertexiberica.example" },
  { name: "Grupo Altamira", sector: "Retail", website: "grupoaltamira.example" },
  { name: "Proseco Digital", sector: "Marketing", website: "prosecodigital.example" },
  { name: "Meridian Consulting", sector: "Finanzas", website: "meridianconsulting.example" },
  { name: "Ábaco Sistemas", sector: "Tecnología", website: "abacosistemas.example" },
];

const contactNames = [
  "Laura Méndez", "Javier Roa", "Elena Suárez", "Marcos Ferrer",
  "Inés Palomo", "Rubén Castaño", "Carla Aznar", "David Bermejo",
];

function reset() {
  db.exec("DELETE FROM activities; DELETE FROM tasks; DELETE FROM deals; DELETE FROM contacts; DELETE FROM companies;");
}

function seed() {
  reset();

  const insertCompany = db.prepare("INSERT INTO companies (name, sector, website) VALUES (?, ?, ?)");
  const companyIds = companies.map((c) => insertCompany.run(c.name, c.sector, c.website).lastInsertRowid);

  const insertContact = db.prepare("INSERT INTO contacts (name, email, phone, company_id) VALUES (?, ?, ?, ?)");
  const contactIds = contactNames.map((name, i) => {
    const slug = name.toLowerCase().replace(/\s+/g, ".").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return insertContact.run(name, `${slug}@empresa.example`, `+34 6${10000000 + i * 7654321}`, companyIds[i % companyIds.length]).lastInsertRowid;
  });

  const insertDeal = db.prepare(
    "INSERT INTO deals (title, value, stage, company_id, contact_id) VALUES (?, ?, ?, ?, ?)"
  );
  const dealStages = ["inicial", "inicial", "cualificado", "cualificado", "propuesta", "negociacion", "ganado", "ganado", "perdido"];
  const dealIds = dealStages.map((stage, i) => {
    const companyId = companyIds[i % companyIds.length];
    const contactId = contactIds[i % contactIds.length];
    const value = 8000 + i * 4300;
    return insertDeal.run(`Implantación ERP · lote ${i + 1}`, value, stage, companyId, contactId).lastInsertRowid;
  });

  const insertTask = db.prepare("INSERT INTO tasks (title, due_date, done, deal_id) VALUES (?, ?, ?, ?)");
  insertTask.run("Llamada de seguimiento", "2026-07-05", 0, dealIds[0]);
  insertTask.run("Enviar propuesta revisada", "2026-07-05", 0, dealIds[3]);
  insertTask.run("Preparar demo técnica", "2026-07-06", 0, dealIds[4]);
  insertTask.run("Confirmar condiciones contractuales", "2026-07-06", 0, dealIds[5]);
  insertTask.run("Encuesta de satisfacción post-cierre", "2026-07-03", 1, dealIds[6]);

  console.log(`Datos de ejemplo creados: ${companyIds.length} empresas, ${contactIds.length} contactos, ${dealIds.length} oportunidades.`);
}

seed();
