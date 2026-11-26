import { useRef, useState } from "react";
import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FormPrivacyNotice from "../components/FormPrivacyNotice";
import { registrarEventoSitio } from "../lib/siteAnalytics";
import { createLeadSubmissionContext } from "../lib/leadAttribution";

const CSS = `
* { box-sizing: border-box; }
@media (max-width: 768px) {
  .g2 { grid-template-columns: 1fr !important; }
  .sec-pad { padding: 40px 20px !important; }
  .h1 { font-size: 30px !important; }
}
`;

export default function Contacto() {
  const [form, setForm] = useState({ nombre: "", email: "", whatsapp: "", mensaje: "" });
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState("");
  const envioActivo = useRef(false);

  const handleEnviar = async () => {
    if (envioActivo.current) return;

    envioActivo.current = true;
    setEnviando(true);
    setErrorEnvio("");
    let envioCompletado = false;
    const leadContext = createLeadSubmissionContext();

    try {
      const respuesta = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, ...leadContext, asunto: "Contacto desde el sitio web", landing_path: window.location.pathname, service: "GENERAL_CONTACT" }) });
      if (!respuesta.ok) {
        setErrorEnvio("No pudimos enviar tu mensaje. Inténtalo nuevamente o escríbenos por WhatsApp.");
        registrarEventoSitio("site_form_error", {
          contexto: "contacto",
          tipo_formulario: "contacto_general",
          ruta: "/contacto",
          estado: "respuesta_no_exitosa",
        });
        return;
      }

      const resultado = await respuesta.json().catch(() => ({}));
      registrarEventoSitio("site_form_submit", {
        contexto: "contacto",
        tipo_formulario: "contacto_general",
        ruta: "/contacto",
        form_id: "contacto_general",
        lead_id: resultado.lead_id || leadContext.lead_id,
        attribution_id: leadContext.attribution_id,
        lead_stage: "form_submitted",
      });
      envioCompletado = true;
      setEnviado(true);
    } catch {
      setErrorEnvio("No pudimos conectar con el servidor. Inténtalo nuevamente o escríbenos por WhatsApp.");
      registrarEventoSitio("site_form_error", {
        contexto: "contacto",
        tipo_formulario: "contacto_general",
        ruta: "/contacto",
        estado: "error_conexion",
      });
    } finally {
      if (!envioCompletado) envioActivo.current = false;
      setEnviando(false);
    }
  };

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", background: "#fff" }}>
      <Head>
        <link rel="canonical" href="https://www.emporioinmobiliario.com.mx/contacto" />
        <meta name="robots" content="index, follow" />
      </Head>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Navbar />

      <div className="sec-pad" style={{ padding: "64px 32px", background: "linear-gradient(120deg, #fff 0%, #fff5f5 100%)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="g2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>

            {/* Info */}
            <div>
              <p style={{ fontSize: 11, color: "#C8102E", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 14px" }}>Hablemos</p>
              <h1 className="h1" style={{ fontSize: 42, fontWeight: 900, color: "#1a1a2e", margin: "0 0 16px", lineHeight: 1.1 }}>Estamos aquí para ayudarte</h1>
              <p style={{ fontSize: 15, color: "#6b7280", lineHeight: 1.8, margin: "0 0 40px" }}>
                Ya sea para vender, rentar o comprar, estamos listos para ayudarte a lograrlo sin estrés ni sorpresas.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  { icon: "📍", label: "Dirección", value: "5to Retorno de Osa Menor 2A, Reserva Territorial Atlixcayotl, San Andrés Cholula, Pue." },
                  { icon: "📞", label: "Teléfono", value: "222 257 3237", href: "tel:2222573237" },
                  { icon: "✉️", label: "Email", value: "ventas@emporioinmobiliario.mx", href: "mailto:ventas@emporioinmobiliario.mx" },
                ].map(c => (
                  <div key={c.label} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <div style={{ width: 42, height: 42, borderRadius: 10, background: "#fff0f2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{c.icon}</div>
                    <div>
                      <p style={{ margin: "0 0 3px", fontSize: 11, fontWeight: 700, color: "#9ca3af", letterSpacing: "0.08em", textTransform: "uppercase" }}>{c.label}</p>
                      {c.href
                        ? <a href={c.href} style={{ fontSize: 15, fontWeight: 600, color: "#1a1a2e", textDecoration: "none" }}>{c.value}</a>
                        : <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.6 }}>{c.value}</p>
                      }
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 36 }}>
                <p style={{ fontSize: 11, color: "#9ca3af", fontWeight: 700, marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.08em" }}>Síguenos en redes</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {[
                    { label: "FB", href: "https://www.facebook.com/share/1CNyXV7qBP/?mibextid=wwXIfr" },
                    { label: "IG", href: "https://www.instagram.com/emporio.inmobiliariopue" },
                    { label: "TT", href: "https://www.tiktok.com/@emporioinmobiliario" },
                    { label: "YT", href: "https://youtube.com/@emporioinmobiliario1690" },
                    { label: "X",  href: "https://x.com/emporioinmo" },
                  ].map(s => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{ width: 40, height: 40, borderRadius: 10, background: "#1a1a2e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, textDecoration: "none" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#C8102E"}
                      onMouseLeave={e => e.currentTarget.style.background = "#1a1a2e"}
                    >{s.label}</a>
                  ))}
                </div>
              </div>
            </div>

            {/* Formulario */}
            <div style={{ background: "#fff", borderRadius: 20, padding: "36px 32px", boxShadow: "0 4px 32px rgba(0,0,0,0.08)", border: "1px solid #f3f4f6" }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "#1a1a2e", margin: "0 0 6px" }}>Envíanos un mensaje</h2>
              <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 28px" }}>Te contactaremos a la brevedad posible.</p>

              {enviado ? (
                <div style={{ background: "#f0fdf4", borderRadius: 16, padding: 40, textAlign: "center" }}>
                  <div style={{ fontSize: 48, marginBottom: 14 }}>✅</div>
                  <h3 style={{ color: "#065f46", margin: "0 0 8px" }}>¡Mensaje recibido!</h3>
                  <p style={{ color: "#6b7280", margin: 0 }}>Te contactaremos muy pronto.</p>
                </div>
              ) : (
                <>
                  {[
                    { label: "Nombre completo", key: "nombre", type: "text", placeholder: "Tu nombre" },
                    { label: "Correo electrónico", key: "email", type: "email", placeholder: "tu@email.com" },
                    { label: "WhatsApp", key: "whatsapp", type: "tel", placeholder: "2221234567" },
                  ].map(f => (
                    <div key={f.key} style={{ marginBottom: 16 }}>
                      <label htmlFor={`contacto-${f.key}`} style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#374151", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" }}>{f.label}</label>
                      <input id={`contacto-${f.key}`} name={f.key} type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm(v => ({ ...v, [f.key]: e.target.value }))}
                        style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #e5e7eb", fontSize: 14, boxSizing: "border-box", fontFamily: "'Montserrat', sans-serif" }} />
                    </div>
                  ))}
                  <div style={{ marginBottom: 22 }}>
                    <label htmlFor="contacto-mensaje" style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#374151", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" }}>Mensaje</label>
                    <textarea id="contacto-mensaje" name="mensaje" placeholder="¿En qué podemos ayudarte?" value={form.mensaje} onChange={e => setForm(v => ({ ...v, mensaje: e.target.value }))}
                      style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #e5e7eb", fontSize: 14, minHeight: 110, resize: "vertical", boxSizing: "border-box", fontFamily: "'Montserrat', sans-serif" }} />
                  </div>
                  {errorEnvio && (
                    <p role="alert" style={{ margin: "0 0 14px", padding: "10px 12px", borderRadius: 10, background: "#fef2f2", color: "#991b1b", fontSize: 13, lineHeight: 1.5 }}>
                      {errorEnvio}
                    </p>
                  )}
                  <FormPrivacyNotice />
                  <button onClick={handleEnviar} disabled={enviando || !form.nombre || !form.whatsapp}
                    style={{ width: "100%", background: "#C8102E", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontWeight: 800, fontSize: 15, cursor: enviando ? "not-allowed" : "pointer", opacity: enviando ? 0.7 : 1, fontFamily: "'Montserrat', sans-serif", marginBottom: 12 }}>
                    {enviando ? "Enviando..." : "Enviar mensaje →"}
                  </button>
                  <a href="https://wa.me/522222573237" target="_blank" rel="noreferrer" style={{ display: "block", width: "100%", background: "#25d366", color: "#fff", borderRadius: 12, padding: "14px", fontWeight: 800, fontSize: 15, textAlign: "center", textDecoration: "none", boxSizing: "border-box" }}>
                    💬 O escríbenos por WhatsApp
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <a href="https://wa.me/522222573237" target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: 24, right: 24, background: "#25d366", color: "#fff", width: 56, height: 56, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, boxShadow: "0 4px 16px rgba(0,0,0,0.2)", textDecoration: "none", zIndex: 100 }}>💬</a>
    </div>
  );
}
