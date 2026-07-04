import { useState } from "react";
import { Flame, Lock } from "lucide-react";
import { auth } from "../api.js";

export default function Login({ onSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await auth.login(username, password);
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-canvas font-sans">
      <form onSubmit={submit} className="w-full max-w-sm bg-surface border border-border rounded-xl p-8">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
            <Flame size={15} className="text-canvas" />
          </div>
          <span className="font-display text-xl font-semibold text-ink">Zócalo CRM</span>
        </div>
        <p className="text-sm text-muted mb-6">Inicia sesión para continuar</p>

        <label className="block text-xs font-medium text-muted mb-1.5">Usuario</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-4 px-3 py-2.5 rounded-lg border border-border text-sm outline-none focus:ring-2 focus:ring-primary/30"
          autoFocus
        />

        <label className="block text-xs font-medium text-muted mb-1.5">Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-5 px-3 py-2.5 rounded-lg border border-border text-sm outline-none focus:ring-2 focus:ring-primary/30"
        />

        {error && (
          <div className="text-xs text-danger mb-4 flex items-center gap-1.5">
            <Lock size={12} /> {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-canvas font-semibold text-sm py-2.5 rounded-lg disabled:opacity-60"
        >
          {loading ? "Comprobando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
