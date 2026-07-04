# Zócalo CRM — Mini CRM

CRM ligero con gestión de contactos y empresas, pipeline de ventas en kanban,
tareas de seguimiento y un panel con métricas. Construido con **React + Vite +
Tailwind** en el frontend y **Node.js + Express + SQLite** en el backend.

## Estructura

```
mini-crm-project/
├── demo/              Demo visual autocontenida (HTML+JS puro, sin backend)
│   └── index.html      Ábrelo directamente en el navegador, sin instalar nada
├── backend/           API REST (Express) + base de datos SQLite
│   ├── db.js          Esquema de la base de datos
│   ├── seed.js         Datos de ejemplo
│   ├── server.js       Punto de entrada del servidor
│   ├── hash-password.js Genera el hash de la contraseña de admin
│   ├── middleware/      Middleware de autenticación (JWT)
│   └── routes/         Endpoints: auth, companies, contacts, deals, tasks, dashboard
└── frontend/          Aplicación React (Vite + Tailwind + Recharts)
    └── src/
        ├── pages/       Login, Dashboard, Pipeline, Contacts, Tasks
        └── components/  Sidebar, StatCard
```

### Demo rápida sin instalar nada

`demo/index.html` es una versión de un solo archivo, con datos de ejemplo y
sin backend, pensada para enseñar el diseño y las interacciones (pipeline
arrastrable, tareas, buscador) con solo abrirla en el navegador. Es la forma
más rápida de mostrarla en una reunión.


## Puesta en marcha

Necesitas Node.js 18 o superior.

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run hash -- "tu-contraseña"    # copia el hash resultante en .env → ADMIN_PASSWORD_HASH
npm run seed                        # crea la base de datos con datos de ejemplo
npm run dev                         # arranca la API en http://localhost:4000
```

### 2. Frontend (en otra terminal)

```bash
cd frontend
npm install
npm run dev     # arranca la app en http://localhost:5173
```

Abre `http://localhost:5173`. En desarrollo el frontend habla con la API a
través del proxy de `vite.config.js`, así que no hace falta CORS manual.
Inicia sesión con el usuario `admin` (o el que pusieras en `ADMIN_USER`) y la
contraseña que hasheaste en el paso anterior.

## Autenticación

Login sencillo de un único usuario:

- El backend guarda solo un **hash bcrypt** de la contraseña (`ADMIN_PASSWORD_HASH`
  en `.env`), nunca la contraseña en claro.
- Al iniciar sesión (`POST /api/auth/login`) se emite un **JWT** válido 12h.
- Todas las rutas de la API salvo `/api/auth/login` y `/api/health` exigen ese
  token en la cabecera `Authorization: Bearer <token>`.
- El frontend guarda el token en `localStorage` y cierra sesión automáticamente
  si el backend responde 401 (token caducado o inválido).

Para cambiar la contraseña, vuelve a ejecutar `npm run hash -- "nueva-contraseña"`
y actualiza `ADMIN_PASSWORD_HASH`.

## Despliegue (Render + Vercel)

### Backend en Render

1. Sube este repositorio a GitHub.
2. En Render: **New → Blueprint**, selecciona el repo (usa el `render.yaml`
   de la raíz) o crea un **Web Service** manual con:
   - Root directory: `backend`
   - Build command: `npm install && npm run seed`
   - Start command: `npm start`
3. Configura las variables de entorno en el panel de Render:
   - `JWT_SECRET` (Render puede generarlo automáticamente)
   - `ADMIN_USER`
   - `ADMIN_PASSWORD_HASH` (genera el hash en local con `npm run hash`)
   - `FRONTEND_URL` → la URL que te dé Vercel (paso siguiente)
4. **Importante sobre el almacenamiento**: SQLite escribe en disco. El plan
   gratuito de Render tiene disco efímero (se borra en cada despliegue). Para
   una demo puntual no pasa nada; si necesitas que los datos persistan entre
   despliegues, añade un *persistent disk* (ya está en `render.yaml`, aunque
   requiere un plan de pago) o migra a PostgreSQL.

### Frontend en Vercel

1. Importa el repositorio en Vercel, con **Root Directory** = `frontend`.
   Vercel detecta Vite automáticamente (build: `npm run build`, output: `dist`).
2. Añade la variable de entorno `VITE_API_URL` con la URL pública de tu
   backend en Render (sin barra final), por ejemplo:
   `https://mini-crm-backend.onrender.com`
3. Despliega. Vuelve a Render y actualiza `FRONTEND_URL` con la URL que te dé
   Vercel, para que el CORS del backend la acepte.

Con esto tienes una URL en vivo (`https://tu-proyecto.vercel.app`) que enseñar,
con login propio y datos reales en el backend.

## Funcionalidades

- **Pipeline**: tablero kanban con 5 fases (Contacto inicial → Cualificado →
  Propuesta → Negociación → Ganado). Arrastra las tarjetas para cambiar de
  fase; el cambio se guarda en la base de datos al soltar.
- **Contactos**: listado con buscador por nombre o empresa, vinculado a las
  oportunidades abiertas.
- **Tareas**: lista de seguimiento con marcado de completadas.
- **Panel**: pipeline abierto, ingresos cerrados, tasa de conversión y
  distribución del valor por fase.

## Modelo de datos

- `companies` — empresas cliente
- `contacts` — personas de contacto, ligadas a una empresa
- `deals` — oportunidades de venta, con fase e importe
- `tasks` — tareas de seguimiento, ligadas opcionalmente a una oportunidad
- `activities` — histórico de cambios de fase (auditoría básica)

## Siguientes pasos sugeridos

Si quieres llevarlo un paso más allá antes de presentarlo:

- Autenticación (login) si va a tener más de un usuario.
- Desplegar el backend (Render/Railway) y el frontend (Vercel/Netlify).
- Sustituir SQLite por PostgreSQL si se espera concurrencia real.
- Añadir tests con Vitest/Supertest para las rutas de la API.
