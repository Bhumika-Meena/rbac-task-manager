import { useState } from "react";
import { login, register } from "./api";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

const AUTH_STORAGE_KEY = "taskAppAuth";

const getInitialAuth = () => {
  const storedValue = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!storedValue) return { token: "", user: null };
  try {
    return JSON.parse(storedValue);
  } catch {
    return { token: "", user: null };
  }
};

function App() {
  const [auth, setAuth] = useState(getInitialAuth);
  const [currentPage, setCurrentPage] = useState(auth.token ? "dashboard" : "login");
  const [responseMessage, setResponseMessage] = useState(null);

  const saveAuth = (nextAuth) => {
    setAuth(nextAuth);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextAuth));
  };

  const clearAuth = () => {
    setAuth({ token: "", user: null });
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const handleRegister = async (payload) => {
    try {
      const response = await register(payload);
      const nextAuth = {
        token: response.data.token,
        user: response.data.user,
      };
      saveAuth(nextAuth);
      setCurrentPage("dashboard");
      setResponseMessage({ type: "success", text: response.message });
    } catch (error) {
      setResponseMessage({ type: "error", text: error.message });
    }
  };

  const handleLogin = async (payload) => {
    try {
      const response = await login(payload);
      const nextAuth = {
        token: response.data.token,
        user: response.data.user,
      };
      saveAuth(nextAuth);
      setCurrentPage("dashboard");
      setResponseMessage({ type: "success", text: response.message });
    } catch (error) {
      setResponseMessage({ type: "error", text: error.message });
    }
  };

  const handleLogout = () => {
    clearAuth();
    setCurrentPage("login");
    setResponseMessage({ type: "success", text: "Logged out successfully" });
  };

  const content =
    !auth.token || !auth.user ? (
      currentPage === "register" ? (
        <RegisterPage onRegister={handleRegister} onSwitchToLogin={() => setCurrentPage("login")} />
      ) : (
        <LoginPage onLogin={handleLogin} onSwitchToRegister={() => setCurrentPage("register")} />
      )
    ) : (
      <DashboardPage
        token={auth.token}
        user={auth.user}
        onLogout={handleLogout}
        onMessage={setResponseMessage}
      />
    );

  return (
    <main className="app-shell">
      <h1>Task Manager</h1>
      {responseMessage && (
        <div className={`alert ${responseMessage.type}`}>
          <span>{responseMessage.text}</span>
          <button type="button" onClick={() => setResponseMessage(null)}>
            x
          </button>
        </div>
      )}
      {content}
    </main>
  );
}

export default App;
