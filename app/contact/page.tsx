"use client";
import ContactForm from "@/components/ContactForm";
import RevealObserver from "@/components/RevealObserver";
import { useLang } from "@/lib/i18n";

export default function ContactPage() {
  const { lang } = useLang();
  const t = (en: string, sq: string) => lang === "en" ? en : sq;

  return (
    <>
      <RevealObserver />

      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-dots" />
        <div className="page-hero-glow" style={{ "--hero-glow-color": "rgba(168,85,247,0.18)" } as React.CSSProperties} />
        <div className="container page-hero-content reveal">
          <div className="section-label">{lang === "en" ? "GET IN TOUCH" : "NA KONTAKTONI"}</div>
          <h1 className="page-hero-title">
            {lang === "en"
              ? <>Let&apos;s build something <span className="gradient-text">together.</span></>
              : <>Le të ndërtojmë diçka <span className="gradient-text">së bashku.</span></>}
          </h1>
          <p className="page-hero-sub">
            {t("Tell us about your project. We'll get back to you within 24 hours.", "Na tregoni për projektin tuaj. Do t'ju kontaktojmë brenda 24 orëve.")}
          </p>
        </div>
      </div>

    <div className="pt-header" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="contact-grid">
          <ContactForm />

          <div className="info-card">
            <div className="info-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6 L20 6 L20 18 L4 18 Z"/><path d="M4 6 L12 13 L20 6"/></svg>
              <div>
                <div className="lbl">Email</div>
                <a className="val" href="mailto:alar.dev2@gmail.com">alar.dev2@gmail.com</a>
              </div>
            </div>
            <div className="info-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.19h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6 6l.93-.97a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16z"/></svg>
              <div>
                <div className="lbl">{t("Phone", "Telefon")}</div>
                <a className="val" href="tel:+355694712357">+355 69 471 2357</a>
              </div>
            </div>
            <div className="info-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 7 V12 L15 14"/></svg>
              <div>
                <div className="lbl">{t("Response time", "Koha e përgjigjes")}</div>
                <div className="val">{t("Under 24 hours", "Nën 24 orë")}</div>
              </div>
            </div>
            <div className="info-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22 C7 16 4 12 4 9 a8 8 0 0 1 16 0 c0 3 -3 7 -8 13Z"/><circle cx="12" cy="9" r="2.5"/></svg>
              <div>
                <div className="lbl">{t("Location", "Vendndodhja")}</div>
                <div className="val">{t("Tirana, Albania", "Tiranë, Shqipëri")}</div>
              </div>
            </div>
            <div className="info-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="6" fill="#22C55E"/></svg>
              <div>
                <div className="lbl">{t("Availability", "Disponueshmëria")}</div>
                <div className="val">{t("Currently accepting new projects", "Aktualisht pranojmë projekte të reja")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
