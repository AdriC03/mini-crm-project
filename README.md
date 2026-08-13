Zócalo CRM

Mini CRM con contactos, empresas, pipeline de ventas en kanban, tareas y un panel de métricas.

Frontend en React + Vite + Tailwind, backend en Express con SQLite.

Estructura
mini-crm-project/
├── demo/         versión de un solo archivo, sin backend
├── backend/      API REST + SQLite
│   ├── db.js
│   ├── seed.js
│   ├── server.js
│   ├── middleware/
│   └── routes/   auth, companies, contacts, deals, tasks, dashboard
└── frontend/     React (Vite + Tailwind + Recharts)
    └── src/
        ├── pages/
        └── components/

demo/index.html se abre directamente en el navegador con datos falsos, sin levantar nada. Sirve para ver el diseño y probar el kanban sin instalar.

Arrancar en local

Backend:

bash
cd backend
npm install
cp .env.example .env
npm run hash -- "tu-contraseña"   # el hash va a ADMIN_PASSWORD_HASH en .env
npm run seed
npm run dev                        # localhost:4000

Frontend:

bash
cd frontend
npm install
npm run dev     # localhost:5173

El proxy de vite.config.js se encarga de redirigir /api al backend, así que no hay que tocar CORS en desarrollo.

Autenticación

Un solo usuario. En .env se guarda un hash bcrypt de la contraseña, nunca la contraseña en claro. POST /api/auth/login devuelve un JWT con 12h de validez que hay que mandar en Authorization: Bearer. Todas las rutas lo exigen menos el propio login y /api/health.

El token se guarda en localStorage. Si el backend responde 401, el frontend cierra la sesión.

Para cambiar la contraseña: npm run hash -- "nueva" y actualizar el .env.

Funcionalidades

Pipeline. Kanban de 5 fases (contacto inicial, cualificado, propuesta, negociación, ganado). Las tarjetas se arrastran entre columnas y el cambio se persiste al soltar.

Contactos. Listado con buscador por nombre o empresa, con las oportunidades abiertas de cada uno.

Tareas. Lista de seguimiento, opcionalmente ligadas a una oportunidad.

Panel. Pipeline abierto, ingresos cerrados, tasa de conversión y valor por fase.

Modelo de datos
Tabla	Contenido
companies	empresas cliente
contacts	personas, ligadas a una empresa
deals	oportunidades, con fase e importe
tasks	tareas de seguimiento
activities	histórico de cambios de fase
Despliegue

Backend en Render, frontend en Vercel.

En Render: web service con root backend, build npm install && npm run seed, start npm start. Variables: JWT_SECRET, ADMIN_USER, ADMIN_PASSWORD_HASH y FRONTEND_URL.

En Vercel: root frontend, detecta Vite solo. Añadir VITE_API_URL apuntando a la URL de Render, sin barra final. Después hay que volver a Render y poner la URL de Vercel en FRONTEND_URL o el CORS la rechaza.

Aviso: el plan gratuito de Render tiene disco efímero, así que la base SQLite se borra en cada despliegue. Para una demo da igual, pero si hace falta persistencia hay que añadir un disco de pago o migrar a Postgres.

Pendiente
Tests de las rutas con Vitest y Supertest.
Migrar a Postgres si alguna vez hay concurrencia real.
Paginación en el listado de contactos; ahora carga todo de golpe.
