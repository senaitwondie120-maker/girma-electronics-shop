import { useState } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LanguageContext";

const PHONE_DISPLAY = "091 871 7933";
const PHONE_TEL = "tel:+251918717933";
const DEVICE_OPTIONS = ["ቴሌቪዥን", "ስልክ", "ሬዲዮ / ስፒከር", "ዲኮደር", "ሌላ"];

export default function HomePage({ navigate, showToast }) {
  const { user } = useAuth();
  const { t } = useLang();

  const [form, setForm] = useState({
    name: user?.fullName || "",
    phone: user?.phone || "",
    device: "ቴሌቪዥን",
    problem: "",
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const services = [
    { id: "tv", device: "ቴሌቪዥን", title: t("svcTvTitle"), tag: t("svcTvTag"), text: t("svcTvText"), image: "/images/tv-repair.jpg" },
    { id: "phone", device: "ስልክ", title: t("svcPhoneTitle"), tag: t("svcPhoneTag"), text: t("svcPhoneText"), image: "/images/phone-repair.jpg" },
    { id: "audio", device: "ሬዲዮ / ስፒከር", title: t("svcAudioTitle"), tag: t("svcAudioTag"), text: t("svcAudioText"), image: "/images/audio-decoder.jpg" },
    { id: "accessories", device: null, title: t("svcAccTitle"), tag: t("svcAccTag"), text: t("svcAccText"), image: "/images/accessories.jpg" },
  ];

  const steps = [
    { num: "01", title: t("step1Title"), text: t("step1Text") },
    { num: "02", title: t("step2Title"), text: t("step2Text") },
    { num: "03", title: t("step3Title"), text: t("step3Text") },
  ];

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const pickService = (device) => {
    if (!device) {
      navigate("shop");
      return;
    }
    setForm((prev) => ({ ...prev, device }));
    document.getElementById("request-form")?.scrollIntoView({ behavior: "smooth" });
  };

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });
    try {
      await apiRequest("/api/requests", { method: "POST", body: form });
      setForm({ name: user?.fullName || "", phone: user?.phone || "", device: "ቴሌቪዥን", problem: "" });
      setStatus({ type: "success", text: t("repairOk") });
      showToast(t("repairOk"));
    } catch {
      setStatus({ type: "error", text: t("repairErr") });
    } finally {
      setSending(false);
    }
  }

  return (
    <main id="top">
      <section className="hero">
        <img src="/images/hero-shop.jpg" alt={t("brandName")} className="hero-bg-img" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-badge">{t("heroBadge")}</span>
            <h1>{t("heroTitle")}</h1>
            <p className="hero-sub">{t("heroSub")}</p>
            <div className="hero-actions">
              <button type="button" className="btn btn-gold" onClick={() => navigate("shop")}>
                {t("heroShopBtn")}
              </button>
              <a href="#request-form" className="btn btn-glass">
                {t("heroRepairBtn")}
              </a>
            </div>
            <div className="hero-highlights">
              <span>✓ {t("heroCheck1")}</span>
              <span>✓ {t("heroCheck2")}</span>
              <span>✓ {t("heroCheck3")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">{t("servicesTag")}</span>
            <h2>{t("servicesTitle")}</h2>
            <p>{t("servicesSub")}</p>
          </div>
          <div className="services-grid">
            {services.map((s) => (
              <article className="service-card" key={s.id}>
                <div className="service-media">
                  <img src={s.image} alt={s.title} loading="lazy" />
                  <span className="service-tag">{s.tag}</span>
                </div>
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <button type="button" className="card-link" onClick={() => pickService(s.device)}>
                    {s.device ? t("svcAskRepair") : t("svcBrowseShop")}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted" id="how">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">{t("howTag")}</span>
            <h2>{t("howTitle")}</h2>
          </div>
          <div className="steps-grid">
            {steps.map((step) => (
              <div className="step-card" key={step.num}>
                <span className="step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="request-form">
        <div className="container request-grid">
          <aside className="info-panel">
            <span className="section-tag">{t("contactTag")}</span>
            <h2>{t("contactTitle")}</h2>
            <p className="info-lead">{t("contactLead")}</p>
            <div className="info-photo">
              <img src="/images/tv-repair.jpg" alt={t("svcTvTitle")} loading="lazy" />
            </div>
            <div className="info-list">
              <div className="info-row">
                <span className="info-ic" aria-hidden="true">📍</span>
                <div>
                  <small>{t("addressLabel")}</small>
                  <strong>{t("addressVal")}</strong>
                </div>
              </div>
              <div className="info-row">
                <span className="info-ic" aria-hidden="true">📞</span>
                <div>
                  <small>{t("phoneLabel")}</small>
                  <a href={PHONE_TEL}><strong>{PHONE_DISPLAY}</strong></a>
                </div>
              </div>
            </div>
          </aside>

          <form className="form-card" onSubmit={submit}>
            <h3>{t("formTitle")}</h3>
            <p className="form-note">{t("formNote")}</p>

            <label>
              <span>{t("fieldName")}</span>
              <input name="name" value={form.name} onChange={change} placeholder={t("fieldNamePh")} maxLength="80" required />
            </label>
            <label>
              <span>{t("fieldPhone")}</span>
              <input name="phone" type="tel" value={form.phone} onChange={change} placeholder="09XXXXXXXX" pattern="(\+251|0)[79][0-9]{8}" required />
            </label>
            <label>
              <span>{t("fieldDevice")}</span>
              <select name="device" value={form.device} onChange={change}>
                {DEVICE_OPTIONS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </label>
            <label>
              <span>{t("fieldProblem")}</span>
              <textarea name="problem" rows="4" value={form.problem} onChange={change} placeholder={t("fieldProblemPh")} maxLength="500" required />
            </label>

            <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
              {sending ? t("sendingBtn") : t("sendBtn")}
            </button>
            {status.text && (
              <p role="status" className={`status-msg ${status.type === "success" ? "is-ok" : "is-err"}`}>
                {status.text}
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
