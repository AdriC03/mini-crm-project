import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Pipeline from "./pages/Pipeline.jsx";
import Contacts from "./pages/Contacts.jsx";
import Tasks from "./pages/Tasks.jsx";
import { auth, setUnauthorizedHandler } from "./api.js";

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [loggedIn, setLoggedIn] = useState(auth.isLoggedIn());

  useEffect(() => {
    setUnauthorizedHandler(() => {
      auth.logout();
      setLoggedIn(false);
    });
  }, []);

  if (!loggedIn) {
    return <Login onSuccess={() => setLoggedIn(true)} />;
  }

  const logout = () => {
    auth.logout();
    setLoggedIn(false);
  };

  return (
    <div className="flex h-screen bg-canvas font-sans">
      <Sidebar active={tab} onChange={setTab} onLogout={logout} />
      <main className="flex-1 overflow-hidden">
        {tab === "dashboard" && <Dashboard />}
        {tab === "pipeline" && <Pipeline />}
        {tab === "contacts" && <Contacts />}
        {tab === "tasks" && <Tasks />}
      </main>
    </div>
  );
}
