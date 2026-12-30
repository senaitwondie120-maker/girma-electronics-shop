import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar({ page, navigate, onLogout }) {
  const { user } = useAuth();
  const { lang, toggleLang, t } = useLang();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const go = (target) => {
    setOpen(false);
    navigate(target);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <button type="button" className="brand" onClick={() => go("home")}>
          <span className="brand-mark" aria-hidden="true">ግ</span>
          <span className="brand-copy">
            <strong>{t("brandName")}</strong>
            <small>{t("brandSub")}</small>
          </span>
        </button>

        <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main navigation">
          <button
            type="button"
            className={`nav-link ${page === "home" ? "active" : ""}`}
            onClick={() => go("home")}
          >
            {t("navHome")}
          </button>
          <button
            type="button"
            className={`nav-link ${page === "shop" ? "active" : ""}`}
            onClick={() => go("shop")}
          >
            {t("navShop")}
          </button>
          {user && (
            <button
              type="button"
              className={`nav-link ${page === "dashboard" ? "active" : ""}`}
              onClick={() => go("dashboard")}
            >
              {t("navDashboard")}
            </button>
          )}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="chip-btn"
            onClick={toggleLang}
            title={lang === "am" ? "Switch to English" : "ወደ አማርኛ ቀይር"}
          >
            {t("langToggle")}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t("themeLight") : t("themeDark")}
            title={theme === "dark" ? t("themeLight") : t("themeDark")}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {user ? (
            <button type="button" className="btn btn-outline btn-sm" onClick={onLogout}>
              {t("navLogout")}
            </button>
          ) : (
            <button type="button" className="btn btn-gold btn-sm" onClick={() => go("login")}>
              {t("navLogin")}
            </button>
          )}

          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
