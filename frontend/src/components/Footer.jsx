import { useLang } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>{t("brandName")}</strong>
          <p>{t("footerCopy")} · © {new Date().getFullYear()}</p>
        </div>
        <a href="tel:+251918717933" className="footer-phone">091 871 7933</a>
      </div>
    </footer>
  );
}
