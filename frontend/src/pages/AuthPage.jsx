import { useState } from "react";
import PasswordInput from "../components/PasswordInput";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LanguageContext";

export default function AuthPage({ navigate, showToast, initialMode = "login" }) {
  const { login, register } = useAuth();
  const { t } = useLang();
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (mode === "login") {
        const user = await login(form.email, form.password);
        showToast(`${t("welcome")}, ${user.fullName}!`);
        navigate("dashboard");
      } else {
        const user = await register(form);
        showToast(`${t("welcome")}, ${user.fullName}!`);
        navigate("dashboard");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            className={`auth-tab ${mode === "login" ? "active" : ""}`}
            onClick={() => { setMode("login"); setError(""); }}
          >
            {t("authLoginTab")}
          </button>
          <button
            type="button"
            className={`auth-tab ${mode === "register" ? "active" : ""}`}
            onClick={() => { setMode("register"); setError(""); }}
          >
            {t("authRegisterTab")}
          </button>
        </div>

        <div className="auth-head">
          <h1>{mode === "login" ? t("authLoginTitle") : t("authRegTitle")}</h1>
          <p>{mode === "login" ? t("authLoginSub") : t("authRegSub")}</p>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <>
              <label>
                <span>{t("fieldName")}</span>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={change}
                  placeholder={t("fieldNamePh")}
                  maxLength="80"
                  required
                />
              </label>
              <label>
                <span>{t("fieldPhone")}</span>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={change}
                  placeholder="09XXXXXXXX"
                  pattern="(\+251|0)[79][0-9]{8}"
                  required
                />
              </label>
            </>
          )}

          <label>
            <span>{t("fieldEmail")}</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={change}
              placeholder="name@example.com"
              autoComplete="email"
              required
            />
          </label>

          <label>
            <span>{t("fieldPassword")}</span>
            <PasswordInput
              name="password"
              value={form.password}
              onChange={change}
              placeholder={t("fieldPasswordPh")}
              minLength={mode === "register" ? 6 : undefined}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
          </label>

          {error && <p className="status-msg is-err" role="alert">{error}</p>}

          <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
            {busy ? t("authWait") : mode === "login" ? t("loginBtn") : t("registerBtn")}
          </button>
        </form>

        <div className="auth-switch">
          <button
            type="button"
            className="card-link"
            onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
          >
            {mode === "login" ? t("noAccount") : t("haveAccount")}
          </button>
        </div>

        {mode === "login" && (
          <div className="demo-box">
            <strong>{t("demoHintTitle")}</strong>
            <div><span>Admin:</span> <code>admin@girma.local</code> / <code>admin123</code></div>
            <div><span>Employee:</span> <code>staff@girma.local</code> / <code>staff123</code></div>
          </div>
        )}
      </div>
    </main>
  );
}
