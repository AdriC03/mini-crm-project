const BASE = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : "/api";

let onUnauthorized = () => {};
export const setUnauthorizedHandler = (fn) => { onUnauthorized = fn; };

async function request(path, options = {}) {
  const token = localStorage.getItem("crm_token");
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });

  if (res.status === 401) {
    onUnauthorized();
    throw new Error("Sesión caducada, vuelve a iniciar sesión");
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Error ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const auth = {
  login: async (username, password) => {
    const res = await fetch(`${BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || "No se pudo iniciar sesión");
    localStorage.setItem("crm_token", body.token);
    return body;
  },
  logout: () => localStorage.removeItem("crm_token"),
  isLoggedIn: () => !!localStorage.getItem("crm_token"),
};

export const api = {
  companies: {
    list: () => request("/companies"),
    create: (data) => request("/companies", { method: "POST", body: JSON.stringify(data) }),
  },
  contacts: {
    list: () => request("/contacts"),
    create: (data) => request("/contacts", { method: "POST", body: JSON.stringify(data) }),
  },
  deals: {
    list: () => request("/deals"),
    create: (data) => request("/deals", { method: "POST", body: JSON.stringify(data) }),
    setStage: (id, stage) => request(`/deals/${id}/stage`, { method: "PATCH", body: JSON.stringify({ stage }) }),
    remove: (id) => request(`/deals/${id}`, { method: "DELETE" }),
  },
  tasks: {
    list: () => request("/tasks"),
    create: (data) => request("/tasks", { method: "POST", body: JSON.stringify(data) }),
    toggle: (id) => request(`/tasks/${id}/toggle`, { method: "PATCH" }),
  },
  dashboard: {
    summary: () => request("/dashboard/summary"),
  },
};
