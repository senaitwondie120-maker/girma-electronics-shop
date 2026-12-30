import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import PasswordInput from "../components/PasswordInput";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LanguageContext";

const REPAIR_STATUSES = ["PENDING", "DIAGNOSING", "IN_PROGRESS", "READY", "COMPLETED", "CANCELLED"];
const ORDER_STATUSES = ["PENDING", "CONFIRMED", "READY_FOR_PICKUP", "COMPLETED", "CANCELLED"];
const CATEGORIES = ["CHARGER", "CABLE", "REMOTE", "SPEAKER", "RADIO", "DECODER", "EARPHONE", "ACCESSORY"];

export default function AdminDashboard({ showToast }) {
  const { user } = useAuth();
  const { t, statusLabel, categoryLabel } = useLang();

  const [tab, setTab] = useState("repairs");
  const [repairs, setRepairs] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);

  const [prodForm, setProdForm] = useState({
    name: "",
    category: "CHARGER",
    description: "",
    price: "",
    stockQuantity: "10",
    imageUrl: "/images/accessories.jpg",
  });

  const [empForm, setEmpForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const loadAll = () => {
    apiRequest("/api/requests").then(setRepairs).catch(() => {});
    apiRequest("/api/requests/stats").then(setStats).catch(() => {});
    apiRequest("/api/orders").then(setOrders).catch(() => {});
    apiRequest("/api/products").then(setProducts).catch(() => {});
    apiRequest("/api/users").then(setUsers).catch(() => {});
  };

  useEffect(() => {
    loadAll();
  }, []);

  const updateRepairStatus = async (id, status) => {
    try {
      await apiRequest(`/api/requests/${id}/status`, { method: "PATCH", body: { status } });
      showToast(t("statusUpdated"));
      loadAll();
    } catch (err) { showToast(err.message, "error"); }
  };

  const deleteRepair = async (id) => {
    try {
      await apiRequest(`/api/requests/${id}`, { method: "DELETE" });
      loadAll();
    } catch (err) { showToast(err.message, "error"); }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await apiRequest(`/api/orders/${id}/status`, { method: "PATCH", body: { status } });
      showToast(t("statusUpdated"));
      loadAll();
    } catch (err) { showToast(err.message, "error"); }
  };

  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/api/products", {
        method: "POST",
        body: { ...prodForm, price: Number(prodForm.price), stockQuantity: Number(prodForm.stockQuantity) },
      });
      setProdForm({ name: "", category: "CHARGER", description: "", price: "", stockQuantity: "10", imageUrl: "/images/accessories.jpg" });
      showToast(t("createdOk"));
      loadAll();
    } catch (err) { showToast(err.message, "error"); }
  };

  const updateStock = async (id, stockQuantity) => {
    try {
      await apiRequest(`/api/products/${id}/stock`, { method: "PATCH", body: { stockQuantity: Number(stockQuantity) } });
      showToast(t("stockUpdated"));
      loadAll();
    } catch (err) { showToast(err.message, "error"); }
  };

  const addEmployee = async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/api/users/employees", { method: "POST", body: empForm });
      setEmpForm({ fullName: "", email: "", phone: "", password: "" });
      showToast(t("createdOk"));
      loadAll();
    } catch (err) { showToast(err.message, "error"); }
  };

  const toggleActive = async (id, active) => {
    try {
      await apiRequest(`/api/users/${id}/active`, { method: "PATCH", body: { active } });
      showToast(t("statusUpdated"));
      loadAll();
    } catch (err) { showToast(err.message, "error"); }
  };

  return (
    <main className="section">
      <div className="container">
        <div className="dash-head">
          <div>
            <span className="role-pill is-admin">{t("roleADMIN")}</span>
            <h1>{t("welcome")}, {user.fullName}</h1>
          </div>
        </div>

        <div className="stat-grid">
          <div className="stat-card"><span>{t("statTotalRepairs")}</span><strong>{stats?.total ?? 0}</strong></div>
          <div className="stat-card"><span>{t("statPendingRepairs")}</span><strong>{stats?.pending ?? 0}</strong></div>
          <div className="stat-card"><span>{t("statOrders")}</span><strong>{orders.length}</strong></div>
          <div className="stat-card"><span>{t("statProducts")}</span><strong>{products.length}</strong></div>
          <div className="stat-card"><span>{t("statUsers")}</span><strong>{users.length}</strong></div>
        </div>

        <div className="dash-tabs">
          <button className={tab === "repairs" ? "active" : ""} onClick={() => setTab("repairs")}>{t("tabRepairs")}</button>
          <button className={tab === "orders" ? "active" : ""} onClick={() => setTab("orders")}>{t("tabOrders")}</button>
          <button className={tab === "products" ? "active" : ""} onClick={() => setTab("products")}>{t("tabProducts")}</button>
          <button className={tab === "employees" ? "active" : ""} onClick={() => setTab("employees")}>{t("tabEmployees")}</button>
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
                    <th>{t("actions")}</th>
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
                      <td>
                        <button type="button" className="btn btn-danger btn-xs" onClick={() => deleteRepair(r.id)}>
                          {t("deleteBtn")}
                        </button>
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

        {tab === "products" && (
          <div className="split-panel">
            <form className="form-card" onSubmit={addProduct}>
              <h3>{t("addProduct")}</h3>
              <label>
                <span>{t("productName")}</span>
                <input value={prodForm.name} onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })} required />
              </label>
              <label>
                <span>{t("category")}</span>
                <select value={prodForm.category} onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{categoryLabel(c)}</option>)}
                </select>
              </label>
              <div className="form-row-2">
                <label>
                  <span>{t("price")}</span>
                  <input type="number" step="0.01" min="0.01" value={prodForm.price} onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })} required />
                </label>
                <label>
                  <span>{t("stock")}</span>
                  <input type="number" min="0" value={prodForm.stockQuantity} onChange={(e) => setProdForm({ ...prodForm, stockQuantity: e.target.value })} required />
                </label>
              </div>
              <label>
                <span>{t("description")}</span>
                <textarea rows="2" value={prodForm.description} onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })} />
              </label>
              <button type="submit" className="btn btn-primary btn-block">{t("createBtn")}</button>
            </form>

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
                        <input
                          type="number"
                          min="0"
                          className="stock-input"
                          defaultValue={p.stockQuantity}
                          onBlur={(e) => {
                            if (Number(e.target.value) !== p.stockQuantity) updateStock(p.id, e.target.value);
                          }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "employees" && (
          <div className="split-panel">
            <form className="form-card" onSubmit={addEmployee}>
              <h3>{t("addEmployee")}</h3>
              <label>
                <span>{t("fieldName")}</span>
                <input value={empForm.fullName} onChange={(e) => setEmpForm({ ...empForm, fullName: e.target.value })} required />
              </label>
              <label>
                <span>{t("fieldEmail")}</span>
                <input type="email" value={empForm.email} onChange={(e) => setEmpForm({ ...empForm, email: e.target.value })} required />
              </label>
              <label>
                <span>{t("fieldPhone")}</span>
                <input type="tel" placeholder="09XXXXXXXX" pattern="(\+251|0)[79][0-9]{8}" value={empForm.phone} onChange={(e) => setEmpForm({ ...empForm, phone: e.target.value })} required />
              </label>
              <label>
                <span>{t("fieldPassword")}</span>
                <PasswordInput
                  value={empForm.password}
                  onChange={(e) => setEmpForm({ ...empForm, password: e.target.value })}
                  placeholder={t("fieldPasswordPh")}
                  minLength={6}
                  autoComplete="new-password"
                />
              </label>
              <button type="submit" className="btn btn-primary btn-block">{t("createBtn")}</button>
            </form>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>{t("fieldName")}</th>
                    <th>{t("fieldEmail")}</th>
                    <th>Role</th>
                    <th>{t("status")}</th>
                    <th>{t("actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td><strong>{u.fullName}</strong><br /><small>{u.phone}</small></td>
                      <td>{u.email}</td>
                      <td><span className={`role-pill small is-${u.role.toLowerCase()}`}>{u.role}</span></td>
                      <td>{u.active ? t("active") : t("inactive")}</td>
                      <td>
                        {u.role !== "ADMIN" && (
                          <button
                            type="button"
                            className={`btn btn-xs ${u.active ? "btn-danger" : "btn-outline"}`}
                            onClick={() => toggleActive(u.id, !u.active)}
                          >
                            {u.active ? t("deactivate") : t("activate")}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
