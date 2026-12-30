import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LanguageContext";

const REPAIR_STATUSES = ["PENDING", "DIAGNOSING", "IN_PROGRESS", "READY", "COMPLETED", "CANCELLED"];
const ORDER_STATUSES = ["PENDING", "CONFIRMED", "READY_FOR_PICKUP", "COMPLETED", "CANCELLED"];

export default function EmployeeDashboard({ showToast }) {
  const { user } = useAuth();
  const { t, statusLabel, categoryLabel } = useLang();
  const [tab, setTab] = useState("repairs");
  const [repairs, setRepairs] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState(null);

  const loadAll = () => {
    apiRequest("/api/requests").then(setRepairs).catch(() => {});
    apiRequest("/api/requests/stats").then(setStats).catch(() => {});
    apiRequest("/api/orders").then(setOrders).catch(() => {});
    apiRequest("/api/products").then(setProducts).catch(() => {});
  };

  useEffect(() => {
    loadAll();
  }, []);

  const updateRepairStatus = async (id, status) => {
    try {
      await apiRequest(`/api/requests/${id}/status`, { method: "PATCH", body: { status } });
      showToast(t("statusUpdated"));
      loadAll();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await apiRequest(`/api/orders/${id}/status`, { method: "PATCH", body: { status } });
      showToast(t("statusUpdated"));
      loadAll();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const updateStock = async (id, stockQuantity) => {
    try {
      await apiRequest(`/api/products/${id}/stock`, { method: "PATCH", body: { stockQuantity: Number(stockQuantity) } });
      showToast(t("stockUpdated"));
      loadAll();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <main className="section">
      <div className="container">
        <div className="dash-head">
          <div>
            <span className="role-pill is-emp">{t("roleEMPLOYEE")}</span>
            <h1>{t("welcome")}, {user.fullName}</h1>
          </div>
        </div>

        <div className="stat-grid">
          <div className="stat-card"><span>{t("statTotalRepairs")}</span><strong>{stats?.total ?? 0}</strong></div>
          <div className="stat-card"><span>{t("statPendingRepairs")}</span><strong>{stats?.pending ?? 0}</strong></div>
          <div className="stat-card"><span>{t("statOrders")}</span><strong>{orders.length}</strong></div>
          <div className="stat-card"><span>{t("statProducts")}</span><strong>{products.length}</strong></div>
        </div>

        <div className="dash-tabs">
          <button className={tab === "repairs" ? "active" : ""} onClick={() => setTab("repairs")}>{t("tabRepairs")}</button>
          <button className={tab === "orders" ? "active" : ""} onClick={() => setTab("orders")}>{t("tabOrders")}</button>
          <button className={tab === "stock" ? "active" : ""} onClick={() => setTab("stock")}>{t("tabProducts")}</button>
        </div>

        {tab === "repairs" && (
          <div className="table-card">
            {repairs.length === 0 ? <p className="muted-center">{t("noData")}</p> : (
              <table>
                <thead>
                  <tr>
                    <th>{t("customer")}</th>
                    <th>{t("fieldPhone")}</th>
                    <th>{t("fieldDevice")}</th>
                    <th>{t("fieldProblem")}</th>
                    <th>{t("status")}</th>
                  </tr>
                </thead>
                <tbody>
                  {repairs.map((r) => (
                    <tr key={r.id}>
                      <td><strong>{r.name}</strong></td>
                      <td>{r.phone}</td>
                      <td>{r.device}</td>
                      <td>{r.problem}</td>
                      <td>
                        <select value={r.status} onChange={(e) => updateRepairStatus(r.id, e.target.value)}>
                          {REPAIR_STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === "orders" && (
          <div className="table-card">
            {orders.length === 0 ? <p className="muted-center">{t("noData")}</p> : (
              <table>
                <thead>
                  <tr>
                    <th>{t("orderCode")}</th>
                    <th>{t("customer")}</th>
                    <th>{t("items")}</th>
                    <th>{t("total")}</th>
                    <th>{t("status")}</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td><strong>{o.orderCode}</strong></td>
                      <td>{o.customerName}<br /><small>{o.customerPhone}</small></td>
                      <td>{o.items.map((i) => `${i.productName} ×${i.quantity}`).join(", ")}</td>
                      <td>{Number(o.totalAmount).toLocaleString()} {t("birr")}</td>
                      <td>
                        <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)}>
                          {ORDER_STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === "stock" && (
          <div className="table-card">
            <table>
              <thead>
                <tr>
                  <th>{t("productName")}</th>
                  <th>{t("category")}</th>
                  <th>{t("price")}</th>
                  <th>{t("stock")}</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong></td>
                    <td>{categoryLabel(p.category)}</td>
                    <td>{Number(p.price).toLocaleString()}</td>
                    <td>
                      <div className="inline-edit">
                        <input
                          type="number"
                          min="0"
                          defaultValue={p.stockQuantity}
                          onBlur={(e) => {
                            if (Number(e.target.value) !== p.stockQuantity) {
                              updateStock(p.id, e.target.value);
                            }
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
