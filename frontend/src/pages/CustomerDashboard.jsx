import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LanguageContext";

const DEVICE_OPTIONS = ["ቴሌቪዥን", "ስልክ", "ሬዲዮ / ስፒከር", "ዲኮደር", "ሌላ"];

export default function CustomerDashboard({ navigate, showToast }) {
  const { user } = useAuth();
  const { t, statusLabel } = useLang();
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [repairs, setRepairs] = useState([]);
  const [form, setForm] = useState({ name: user.fullName, phone: user.phone, device: "ቴሌቪዥን", problem: "" });
  const [busy, setBusy] = useState(false);

  const loadData = () => {
    apiRequest("/api/orders/my").then(setOrders).catch(() => {});
    apiRequest("/api/requests/my").then(setRepairs).catch(() => {});
  };

  useEffect(() => {
    loadData();
  }, []);

  const submitRepair = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await apiRequest("/api/requests", { method: "POST", body: form });
      setForm({ name: user.fullName, phone: user.phone, device: "ቴሌቪዥን", problem: "" });
      showToast(t("repairOk"));
      loadData();
      setTab("repairs");
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="section">
      <div className="container">
        <div className="dash-head">
          <div>
            <span className="role-pill">{t("roleCUSTOMER")}</span>
            <h1>{t("welcome")}, {user.fullName}</h1>
          </div>
          <button type="button" className="btn btn-gold btn-sm" onClick={() => navigate("shop")}>
            {t("heroShopBtn")}
          </button>
        </div>

        <div className="stat-grid">
          <div className="stat-card"><span>{t("tabMyOrders")}</span><strong>{orders.length}</strong></div>
          <div className="stat-card"><span>{t("tabMyRepairs")}</span><strong>{repairs.length}</strong></div>
        </div>

        <div className="dash-tabs">
          <button className={tab === "orders" ? "active" : ""} onClick={() => setTab("orders")}>{t("tabMyOrders")}</button>
          <button className={tab === "repairs" ? "active" : ""} onClick={() => setTab("repairs")}>{t("tabMyRepairs")}</button>
          <button className={tab === "new" ? "active" : ""} onClick={() => setTab("new")}>{t("tabNewRepair")}</button>
        </div>

        {tab === "orders" && (
          <div className="table-card">
            {orders.length === 0 ? <p className="muted-center">{t("noData")}</p> : (
              <table>
                <thead>
                  <tr>
                    <th>{t("orderCode")}</th>
                    <th>{t("items")}</th>
                    <th>{t("total")}</th>
                    <th>{t("status")}</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td><strong>{o.orderCode}</strong></td>
                      <td>{o.items.map((i) => `${i.productName} ×${i.quantity}`).join(", ")}</td>
                      <td>{Number(o.totalAmount).toLocaleString()} {t("birr")}</td>
                      <td><span className={`badge st-${o.status}`}>{statusLabel(o.status)}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === "repairs" && (
          <div className="table-card">
            {repairs.length === 0 ? <p className="muted-center">{t("noData")}</p> : (
              <table>
                <thead>
                  <tr>
                    <th>{t("fieldDevice")}</th>
                    <th>{t("fieldProblem")}</th>
                    <th>{t("status")}</th>
                  </tr>
                </thead>
                <tbody>
                  {repairs.map((r) => (
                    <tr key={r.id}>
                      <td><strong>{r.device}</strong></td>
                      <td>{r.problem}</td>
                      <td><span className={`badge st-${r.status}`}>{statusLabel(r.status)}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === "new" && (
          <form className="form-card narrow-card" onSubmit={submitRepair}>
            <h3>{t("formTitle")}</h3>
            <label>
              <span>{t("fieldDevice")}</span>
              <select value={form.device} onChange={(e) => setForm({ ...form, device: e.target.value })}>
                {DEVICE_OPTIONS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </label>
            <label>
              <span>{t("fieldProblem")}</span>
              <textarea rows="4" value={form.problem} onChange={(e) => setForm({ ...form, problem: e.target.value })} required />
            </label>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? t("sendingBtn") : t("sendBtn")}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
