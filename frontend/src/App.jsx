import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import AdminDashboard from "./pages/AdminDashboard";
import AuthPage from "./pages/AuthPage";
import CustomerDashboard from "./pages/CustomerDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";

function getHashPage() {
  const h = (window.location.hash || "").replace(/^#/, "").trim();
  if (["home", "shop", "login", "register", "dashboard"].includes(h)) return h;
  return "home";
}

function AppShell() {
  const { user, loading, logout } = useAuth();
  const [page, setPage] = useState(getHashPage);
  const [toast, setToast] = useState(null);

  const showToast = (text, type = "ok") => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3200);
  };

  const navigate = (target) => {
    window.location.hash = target;
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onHash = () => setPage(getHashPage());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("home");
  };

  let content;
  if (page === "shop") {
    content = <ShopPage navigate={navigate} showToast={showToast} />;
  } else if (page === "login" || page === "register") {
    if (user && !loading) {
      content = renderDashboard(user, navigate, showToast);
    } else {
      content = <AuthPage navigate={navigate} showToast={showToast} initialMode={page === "register" ? "register" : "login"} />;
    }
  } else if (page === "dashboard") {
    if (loading) {
      content = <main className="section"><div className="container muted-center">Loading…</div></main>;
    } else if (!user) {
      content = <AuthPage navigate={navigate} showToast={showToast} initialMode="login" />;
    } else {
      content = renderDashboard(user, navigate, showToast);
    }
  } else {
    content = <HomePage navigate={navigate} showToast={showToast} />;
  }

  return (
    <div className="page">
      <Navbar page={page} navigate={navigate} onLogout={handleLogout} />
      {content}
      <Footer />
      <Toast toast={toast} />
    </div>
  );
}

function renderDashboard(user, navigate, showToast) {
  if (user.role === "ADMIN") return <AdminDashboard showToast={showToast} />;
  if (user.role === "EMPLOYEE") return <EmployeeDashboard showToast={showToast} />;
  return <CustomerDashboard navigate={navigate} showToast={showToast} />;
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AppShell />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
