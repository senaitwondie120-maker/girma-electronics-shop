import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LanguageContext";

const CATEGORIES = ["", "CHARGER", "CABLE", "REMOTE", "SPEAKER", "RADIO", "DECODER", "EARPHONE", "ACCESSORY"];

export default function ShopPage({ navigate, showToast }) {
  const { user } = useAuth();
  const { t, categoryLabel, statusLabel } = useLang();

  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [notes, setNotes] = useState("");
  const [placing, setPlacing] = useState(false);

  const [trackCode, setTrackCode] = useState("");
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackErr, setTrackErr] = useState("");

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (search.trim()) params.set("search", search.trim());
    const qs = params.toString() ? `?${params.toString()}` : "";
    apiRequest(`/api/products${qs}`)
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [category, search]);

  const addToCart = (product) => {
    if (!user) {
      showToast(t("loginToOrderNotice"), "error");
      navigate("login");
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stockQuantity) return prev;
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const changeQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.product.id !== productId) return i;
          const next = i.quantity + delta;
          if (next > i.product.stockQuantity) return i;
          return { ...i, quantity: next };
        })
        .filter((i) => i.quantity > 0)
    );
  };

  const cartTotal = cart.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0);

  const placeOrder = async () => {
    if (!user) {
      navigate("login");
      return;
    }
    if (cart.length === 0) return;
    setPlacing(true);
    try {
      const res = await apiRequest("/api/orders", {
        method: "POST",
        body: {
          customerPhone: user.phone,
          notes,
          items: cart.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
        },
      });
      setCart([]);
      setNotes("");
      showToast(`${t("orderPlaced")} ${res.orderCode}`);
      const refreshed = await apiRequest("/api/products");
      setProducts(Array.isArray(refreshed) ? refreshed : []);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setPlacing(false);
    }
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!trackCode.trim()) return;
    setTrackErr("");
    setTrackedOrder(null);
    try {
      const res = await apiRequest(`/api/orders/track/${encodeURIComponent(trackCode.trim())}`);
      setTrackedOrder(res);
    } catch {
      setTrackErr(t("trackNotFound"));
    }
  };

  return (
    <main className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-tag">{t("navShop")}</span>
          <h2>{t("shopTitle")}</h2>
          <p>{t("shopSub")}</p>
        </div>

        {!user && (
          <div className="auth-banner">
            <span>{t("loginToOrderNotice")}</span>
            <button type="button" className="btn btn-gold btn-sm" onClick={() => navigate("login")}>
              {t("loginToOrderBtn")}
            </button>
          </div>
        )}

        <div className="shop-toolbar">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("searchPh")}
            className="search-input"
          />
          <div className="cat-chips">
            {CATEGORIES.map((c) => (
              <button
                key={c || "ALL"}
                type="button"
                className={`cat-chip ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c ? categoryLabel(c) : t("allCategories")}
              </button>
            ))}
          </div>
        </div>

        <div className="shop-layout">
          <div>
            {loading ? (
              <p className="muted-center">{t("authWait")}</p>
            ) : products.length === 0 ? (
              <p className="muted-center">{t("noData")}</p>
            ) : (
              <div className="products-grid">
                {products.map((p) => (
                  <article className="product-card" key={p.id}>
                    <div className="product-img">
                      <img src={p.imageUrl || "/images/accessories.jpg"} alt={p.name} loading="lazy" />
                      <span className={`stock-badge ${p.inStock ? "is-in" : "is-out"}`}>
                        {p.inStock ? `${t("inStock")} (${p.stockQuantity})` : t("outOfStock")}
                      </span>
                    </div>
                    <div className="product-body">
                      <small className="product-cat">{categoryLabel(p.category)}</small>
                      <h3>{p.name}</h3>
                      <p>{p.description}</p>
                      <div className="product-foot">
                        <strong className="price">{Number(p.price).toLocaleString()} {t("birr")}</strong>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          disabled={!p.inStock}
                          onClick={() => addToCart(p)}
                        >
                          {t("addToCart")}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <aside className="shop-sidebar">
            <div className="panel-card">
              <h3>{t("cartTitle")} ({cart.reduce((s, i) => s + i.quantity, 0)})</h3>
              {cart.length === 0 ? (
                <p className="muted">{t("cartEmpty")}</p>
              ) : (
                <>
                  <div className="cart-list">
                    {cart.map((item) => (
                      <div className="cart-item" key={item.product.id}>
                        <div>
                          <strong>{item.product.name}</strong>
                          <small>{Number(item.product.price).toLocaleString()} {t("birr")}</small>
                        </div>
                        <div className="qty-ctrl">
                          <button type="button" onClick={() => changeQty(item.product.id, -1)}>−</button>
                          <span>{item.quantity}</span>
                          <button type="button" onClick={() => changeQty(item.product.id, 1)}>+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <label className="notes-label">
                    <span>{t("cartNotes")}</span>
                    <textarea rows="2" value={notes} onChange={(e) => setNotes(e.target.value)} />
                  </label>
                  <div className="cart-total">
                    <span>{t("cartTotal")}</span>
                    <strong>{cartTotal.toLocaleString()} {t("birr")}</strong>
                  </div>
                  <button
                    type="button"
                    className="btn btn-gold btn-block"
                    disabled={placing}
                    onClick={placeOrder}
                  >
                    {placing ? t("sendingBtn") : t("placeOrder")}
                  </button>
                </>
              )}
            </div>

            <div className="panel-card">
              <h3>{t("trackTitle")}</h3>
              <form className="track-form" onSubmit={handleTrack}>
                <input
                  value={trackCode}
                  onChange={(e) => setTrackCode(e.target.value)}
                  placeholder={t("trackPh")}
                />
                <button type="submit" className="btn btn-outline btn-sm">{t("trackBtn")}</button>
              </form>
              {trackErr && <p className="status-msg is-err">{trackErr}</p>}
              {trackedOrder && (
                <div className="track-result">
                  <div><strong>{trackedOrder.orderCode}</strong> <span className={`badge st-${trackedOrder.status}`}>{statusLabel(trackedOrder.status)}</span></div>
                  <small>{Number(trackedOrder.totalAmount).toLocaleString()} {t("birr")}</small>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
