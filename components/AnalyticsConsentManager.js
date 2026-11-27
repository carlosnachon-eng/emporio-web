import { useEffect, useState } from "react";
import Link from "next/link";
import GoogleAnalytics from "./GoogleAnalytics";
import {
  ANALYTICS_CONSENT_EVENT,
  readAnalyticsConsent,
  saveAnalyticsConsent,
} from "../lib/analyticsConsent";

export default function AnalyticsConsentManager() {
  const [preference, setPreference] = useState("loading");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setPreference(readAnalyticsConsent());
    const onChange = (event) => setPreference(event.detail?.value || readAnalyticsConsent());
    window.addEventListener(ANALYTICS_CONSENT_EVENT, onChange);
    return () => window.removeEventListener(ANALYTICS_CONSENT_EVENT, onChange);
  }, []);

  const choose = (value) => {
    if (saveAnalyticsConsent(value)) {
      setPreference(value);
      setEditing(false);
    }
  };

  const showPanel = preference === "unknown" || editing;

  return (
    <>
      {preference === "accepted" ? <GoogleAnalytics /> : null}
      {showPanel ? (
        <section className="consent-panel" role="dialog" aria-label="Preferencias de analítica" aria-live="polite">
          <p>
            Usamos analítica no esencial únicamente con tu autorización para entender el uso del sitio y el origen de solicitudes. Puedes aceptar, rechazar o cambiar tu decisión después. La navegación y los formularios funcionan en cualquier caso. <Link href="/aviso-privacidad">Ver aviso</Link>.
          </p>
          <div>
            <button type="button" className="secondary" onClick={() => choose("rejected")}>Rechazar</button>
            <button type="button" className="primary" onClick={() => choose("accepted")}>Aceptar analítica</button>
          </div>
        </section>
      ) : preference === "loading" ? null : (
        <button type="button" className="consent-settings" onClick={() => setEditing(true)} aria-label="Modificar preferencias de privacidad">
          Privacidad
        </button>
      )}
      <style jsx>{`
        .consent-panel { position: fixed; z-index: 10000; left: 16px; right: 16px; bottom: 16px; max-width: 760px; margin: auto; padding: 16px 18px; border: 1px solid #d1d5db; border-radius: 12px; background: #fff; color: #1f2937; box-shadow: 0 12px 40px rgba(0,0,0,.18); font-family: var(--font-montserrat), sans-serif; }
        p { margin: 0 0 12px; font-size: 13px; line-height: 1.55; }
        p :global(a) { color: #9f1239; font-weight: 700; }
        div { display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
        button { border: 1px solid #9f1239; border-radius: 8px; padding: 9px 14px; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
        .primary { background: #9f1239; color: #fff; }
        .secondary { background: #fff; color: #9f1239; }
        .consent-settings { position: fixed; z-index: 9998; right: 12px; bottom: 12px; border: 1px solid #d1d5db; border-radius: 999px; padding: 7px 11px; background: rgba(255,255,255,.96); color: #4b5563; font: 600 11px var(--font-montserrat), sans-serif; box-shadow: 0 4px 18px rgba(0,0,0,.12); cursor: pointer; }
        @media (max-width: 520px) { .consent-panel { left: 10px; right: 10px; bottom: 10px; } div { justify-content: stretch; } button { flex: 1; } }
      `}</style>
    </>
  );
}
