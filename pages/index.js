import equiahInventory from "../lib/equiahInventory.cjs";
import { useState } from "react";
import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DevelopmentLinks from "../components/DevelopmentLinks";
import { generarSlugPropiedad } from "../lib/propertySeo";

const fmt = (n) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0 }).format(n || 0);

const BENEFICIOS = [
  { icon: "🏆", title: "+20 años de experiencia", desc: "Trayectoria inmobiliaria nacida en Puebla y aplicada hoy también en Veracruz." },
  { icon: "💸", title: "Sin costo hasta cerrar", desc: "No pagas nada hasta que se firma el contrato. Cero riesgo para ti." },
  { icon: "📱", title: "+20 portales especializados", desc: "Tu propiedad en TikTok, Instagram, Facebook y más de 20 portales." },
  { icon: "🔍", title: "Filtramos a los clientes", desc: "Verificamos a los interesados y acompañamos cada visita." },
  { icon: "⚖️", title: "Asesoría legal incluida", desc: "Contrato y revisión legal sin costo adicional." },
  { icon: "📊", title: "Reportes semanales", desc: "Te informamos del avance de tu propiedad cada semana." },
];

const PASOS = [
  { num: "01", title: "Nos compartes tu propiedad", desc: "Cuéntanos los detalles y agendamos una visita." },
  { num: "02", title: "Fotos y publicación", desc: "Tomamos fotos y publicamos en todos los portales." },
  { num: "03", title: "Filtramos interesados", desc: "Atendemos a los clientes y filtramos a los más serios." },
  { num: "04", title: "Firma de contrato", desc: "Firmamos contrato con asesoría legal incluida." },
  { num: "05", title: "Tú cobras", desc: "Recibes tu renta o venta y nosotros cobramos nuestra comisión." },
];

const CSS = `
  * { box-sizing: border-box; }
  @media (max-width: 1024px) {
    .desarrollos-grid { grid-template-columns: 1fr 1fr !important; }
  }
  @media (max-width: 768px) {
    .hero-grid        { grid-template-columns: 1fr !important; }
    .dos-caminos      { grid-template-columns: 1fr !important; }
    .props-grid       { grid-template-columns: 1fr !important; }
    .desarrollos-grid { grid-template-columns: 1fr !important; }
    .beneficios-grid  { grid-template-columns: 1fr 1fr !important; }
    .pasos-grid       { grid-template-columns: 1fr 1fr !important; }
    .resenas-grid     { grid-template-columns: 1fr !important; }
    .blindaje-grid    { grid-template-columns: 1fr 1fr !important; }
    .hero-title       { font-size: 34px !important; }
    .hero-pad         { padding: 44px 20px 56px !important; }
    .sec-pad          { padding: 52px 20px !important; }
    .sec-title        { font-size: 26px !important; }
    .cta-title        { font-size: 28px !important; }
  }
  @media (max-width: 480px) {
    .beneficios-grid  { grid-template-columns: 1fr !important; }
    .pasos-grid       { grid-template-columns: 1fr !important; }
    .blindaje-grid    { grid-template-columns: 1fr !important; }
    .hero-title       { font-size: 28px !important; }
  }
`;

export default function Home({ propiedadesDestacadas = [] }) {
  const [busqueda, setBusqueda] = useState("rental");

  return (
    <>
      <Head>
        <title>Emporio Inmobiliario | Propiedades y servicios en Puebla y Veracruz</title>
        <meta name="description" content="Emporio Inmobiliario: inmobiliaria en Puebla con más de 20 años y operación en Veracruz. Compra, renta, comercialización, administración y Blindaje Legal." />
        <meta name="keywords" content="inmobiliaria puebla, renta puebla, venta casas puebla, departamentos en renta puebla, casas en venta puebla, inmobiliaria cholula, propiedades puebla" />
        <meta property="og:title" content="Emporio Inmobiliario | Puebla y Veracruz" />
        <meta property="og:description" content="Una sola empresa inmobiliaria para comprar, rentar y cuidar tu patrimonio en Puebla y Veracruz." />
        <meta property="og:image" content="https://www.emporioinmobiliario.com.mx/logo.png" />
        <meta property="og:url" content="https://www.emporioinmobiliario.com.mx/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.emporioinmobiliario.com.mx/" />
      </Head>

      <div style={{ fontFamily: "'Montserrat', sans-serif", background: "#fff" }}>
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <Navbar />


  
        {/* HERO */}
        <div style={{ background: "linear-gradient(120deg, #fff 0%, #fff5f5 100%)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,16,46,0.06) 0%, transparent 70%)" }} />
          <div className="hero-pad" style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 32px 88px", position: "relative", zIndex: 1 }}>
            <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff0f2", border: "1px solid #fecdd3", padding: "6px 14px", borderRadius: 99, marginBottom: 24 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C8102E", display: "inline-block" }} />
                  <span style={{ fontSize: 11, color: "#C8102E", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>Emporio Inmobiliario · Puebla y Veracruz</span>
                </div>
                <h1 className="hero-title" style={{ fontSize: 52, fontWeight: 900, color: "#1a1a2e", lineHeight: 1.1, margin: "0 0 20px", letterSpacing: "-0.02em" }}>
                  Un solo Emporio.<br /><span style={{ color: "#C8102E" }}>Dos plazas</span>, la misma experiencia.
                </h1>
                <p style={{ fontSize: 16, color: "#6b7280", lineHeight: 1.7, margin: "0 0 32px" }}>
                  Compra, renta, comercializa o administra tu propiedad con Emporio en Puebla y Veracruz. Más de 20 años de experiencia respaldan cada decisión.
                </p>
                <div style={{ background: "#fff", border: "2px solid #f3f4f6", borderRadius: 16, padding: 18, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                    {[{ v: "rental", l: "🏠 Renta" }, { v: "sale", l: "🏡 Venta" }].map(op => (
                      <button key={op.v} onClick={() => setBusqueda(op.v)} style={{
                        flex: 1, padding: "10px 0", borderRadius: 8, border: "2px solid",
                        borderColor: busqueda === op.v ? "#C8102E" : "#f3f4f6",
                        cursor: "pointer", fontWeight: 700, fontSize: 14,
                        fontFamily: "'Montserrat', sans-serif",
                        background: busqueda === op.v ? "#fff0f2" : "#fff",
                        color: busqueda === op.v ? "#C8102E" : "#6b7280",
                      }}>{op.l}</button>
                    ))}
                  </div>
                  <a href={`/propiedades?operacion=${busqueda}`} style={{
                    display: "block", width: "100%", background: "#C8102E", color: "#fff",
                    padding: "13px 0", borderRadius: 10, fontWeight: 800, fontSize: 15,
                    textAlign: "center", textDecoration: "none",
                  }}>🔍 Ver propiedades en Puebla y Veracruz</a>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { val: "+5,000", label: "Propiedades promovidas", icon: "🏠" },
                  { val: "+3,000", label: "Operaciones cerradas",   icon: "🤝" },
                  { val: "+20",   label: "Años de experiencia",     icon: "⭐" },
                  { val: "90K+",  label: "Seguidores en TikTok",    icon: "📱" },
                ].map((s, i) => (
                  <div key={i} style={{ background: "#fff", border: "1px solid #f3f4f6", borderRadius: 20, padding: "24px 16px", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", textAlign: "center" }}>
                    <div style={{ fontSize: 28, marginBottom: 6 }}>{s.icon}</div>
                    <div style={{ fontSize: 26, fontWeight: 900, color: "#C8102E", lineHeight: 1 }}>{s.val}</div>
                    <div style={{ fontSize: 11, color: "#6b7280", marginTop: 6, fontWeight: 500 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* DOS CAMINOS */}
        <div className="sec-pad" style={{ padding: "72px 32px", background: "#fff" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <p style={{ fontSize: 11, color: "#C8102E", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 10px" }}>¿Qué necesitas hoy?</p>
              <h2 className="sec-title" style={{ fontSize: 36, fontWeight: 900, color: "#1a1a2e", margin: 0 }}>Estamos para los dos lados</h2>
            </div>
            <div className="dos-caminos" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <a href="/propietarios" style={{ textDecoration: "none" }}>
                <div style={{ background: "#1a1a2e", borderRadius: 20, padding: "40px 32px", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(200,16,46,0.15)" }} />
                  <div style={{ fontSize: 40, marginBottom: 16 }}>🏠</div>
                  <h3 style={{ fontSize: 22, fontWeight: 900, color: "#fff", margin: "0 0 12px" }}>Tengo una propiedad</h3>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, margin: "0 0 24px" }}>Renta o vende sin complicaciones. No pagas nada hasta cerrar.</p>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#C8102E", color: "#fff", padding: "10px 20px", borderRadius: 10, fontWeight: 700, fontSize: 13 }}>Quiero promover mi propiedad →</span>
                </div>
              </a>
              <a href="/propiedades" style={{ textDecoration: "none" }}>
                <div style={{ background: "#C8102E", borderRadius: 20, padding: "40px 32px", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
                  <div style={{ fontSize: 40, marginBottom: 16 }}>🔑</div>
                  <h3 style={{ fontSize: 22, fontWeight: 900, color: "#fff", margin: "0 0 12px" }}>Busco una propiedad</h3>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.8)", lineHeight: 1.7, margin: "0 0 24px" }}>Explora opciones activas en Puebla y Veracruz. Encuentra la propiedad adecuada para ti.</p>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#fff", color: "#C8102E", padding: "10px 20px", borderRadius: 10, fontWeight: 700, fontSize: 13 }}>Ver propiedades →</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* PROPIEDADES DESTACADAS */}
        {propiedadesDestacadas.length > 0 && (
          <div className="sec-pad" style={{ padding: "72px 32px", background: "#fafafa" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36, flexWrap: "wrap", gap: 12 }}>
                <div>
                  <p style={{ fontSize: 11, color: "#C8102E", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 8px" }}>Catálogo activo</p>
                  <h2 className="sec-title" style={{ fontSize: 36, fontWeight: 900, color: "#1a1a2e", margin: 0 }}>Propiedades destacadas</h2>
                </div>
                <a href="/propiedades" style={{ color: "#C8102E", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Ver todas →</a>
              </div>
              <div className="props-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                {propiedadesDestacadas.map(p => {
                  const precio = p.precio || 0;
                  const img = Array.isArray(p.fotos) && p.fotos[0]?.url;
                  const esVenta = p.operacion === "sale";
                  const ubicacion = [p.colonia, p.ciudad].filter(Boolean).join(", ");
                  return (
                    <a key={p.public_id} href={`/propiedades/${generarSlugPropiedad(p)}`} style={{ textDecoration: "none" }}>
                      <div style={{ borderRadius: 16, overflow: "hidden", background: "#fff", border: "1px solid #f3f4f6" }}>
                        <div style={{ height: 200, background: "#f3f4f6", position: "relative", overflow: "hidden" }}>
                          {img && <img src={img} alt={p.titulo} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                          <div style={{ position: "absolute", top: 10, left: 10 }}>
                            <span style={{ background: esVenta ? "#1a1a2e" : "#C8102E", color: "#fff", padding: "3px 10px", borderRadius: 99, fontSize: 10, fontWeight: 800 }}>
                              {esVenta ? "EN VENTA" : "EN RENTA"}
                            </span>
                          {p.status === "reserved" && (
                            <span style={{ position: "absolute", top: 10, right: 10, background: "#fef3c7", color: "#92400e", border: "1px solid #f59e0b", padding: "4px 10px", borderRadius: 99, fontSize: 11, fontWeight: 800 }}>
                              RESERVADA
                            </span>
                          )}
                          </div>
                        </div>
                        <div style={{ padding: "16px 16px 20px" }}>
                          <h4 style={{ margin: "0 0 6px", fontSize: 14, fontWeight: 700, color: "#1a1a2e", lineHeight: 1.3 }}>{p.titulo}</h4>
                          <p style={{ margin: "0 0 10px", fontSize: 11, color: "#9ca3af" }}>📍 {ubicacion}</p>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ fontSize: 17, fontWeight: 900, color: "#C8102E" }}>{fmt(precio)}</span>
                            <div style={{ display: "flex", gap: 8 }}>
                              {p.recamaras > 0 && <span style={{ fontSize: 11, color: "#6b7280" }}>🛏 {p.recamaras}</span>}
                              {p.banos > 0 && <span style={{ fontSize: 11, color: "#6b7280" }}>🚿 {p.banos}</span>}
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        )}


        {/* DESARROLLOS EN EXCLUSIVA */}
        <div className="sec-pad" style={{ padding: "72px 32px", background: "#fafafa" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36, flexWrap: "wrap", gap: 12 }}>
              <div>
                <p style={{ fontSize: 11, color: "#C8102E", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 8px" }}>Proyectos nuevos</p>
                <h2 className="sec-title" style={{ fontSize: 36, fontWeight: 900, color: "#1a1a2e", margin: 0 }}>Desarrollos inmobiliarios en Puebla y alrededores</h2>
              </div>
              <a href="/desarrollos" style={{ color: "#C8102E", fontWeight: 800, fontSize: 14, textDecoration: "none" }}>Ver todos los desarrollos →</a>
            </div>
            <DevelopmentLinks compact exclude="/desarrollos" />
            <div className="desarrollos-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>

              {/* Casas Nuevas */}
              <a href="/casas-nuevas" style={{ textDecoration: "none" }}>
                <div style={{ borderRadius: 16, overflow: "hidden", background: "#fff", border: "2px solid #C8102E", boxShadow: "0 2px 12px rgba(200,16,46,0.1)", transition: "transform .2s" }}
                  onMouseOver={e => e.currentTarget.style.transform="translateY(-4px)"}
                  onMouseOut={e => e.currentTarget.style.transform="translateY(0)"}>
                  <div style={{ height: 200, background: "#1a1a2e", position: "relative", overflow: "hidden" }}>
                    <img src="/images/casas-nuevas/granjas/render-fachada-calle.jpg" alt="Casas nuevas en Puebla" loading="lazy" decoding="async"
                      style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.78 }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,26,46,.82), transparent)" }} />
                    <div style={{ position: "absolute", top: 10, left: 10 }}>
                      <span style={{ background: "#C8102E", color: "#fff", padding: "3px 10px", borderRadius: 99, fontSize: 10, fontWeight: 800 }}>NUEVO INVENTARIO</span>
                    </div>
                    <div style={{ position: "absolute", bottom: 14, left: 16 }}>
                      <p style={{ margin: 0, fontSize: 18, fontWeight: 900, color: "#fff" }}>Casas Nuevas</p>
                      <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,.7)" }}>Granjas y Bugambilias</p>
                    </div>
                  </div>
                  <div style={{ padding: "16px 16px 20px" }}>
                    <p style={{ margin: "0 0 6px", fontSize: 12, color: "#6b7280" }}>📍 Puebla</p>
                    <p style={{ margin: "0 0 10px", fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>5 casas nuevas agrupadas por zona.</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 17, fontWeight: 900, color: "#C8102E" }}>Desde $2,800,000</span>
                      <span style={{ fontSize: 12, color: "#C8102E", fontWeight: 700 }}>Ver más →</span>
                    </div>
                  </div>
                </div>
              </a>

              {/* Torre Zaia */}
              <a href="/torre-zaia" style={{ textDecoration: "none" }}>
                <div style={{ borderRadius: 16, overflow: "hidden", background: "#fff", border: "1px solid #f3f4f6", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", transition: "transform .2s" }}
                  onMouseOver={e => e.currentTarget.style.transform="translateY(-4px)"}
                  onMouseOut={e => e.currentTarget.style.transform="translateY(0)"}>
                  <div style={{ height: 200, background: "#1a1a2e", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img src="https://res.cloudinary.com/djq3wl79q/image/upload/v1779506032/HEM4_-_Fachada_1_btjb4r.png" alt="Torre Zaia" loading="lazy" decoding="async"
                      style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }}
                      onError={e => { e.target.style.display="none"; }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,26,46,.8), transparent)" }} />
                    <div style={{ position: "absolute", top: 10, left: 10 }}>
                      <span style={{ background: "#C8102E", color: "#fff", padding: "3px 10px", borderRadius: 99, fontSize: 10, fontWeight: 800 }}>PREVENTA</span>
                    </div>
                    <div style={{ position: "absolute", bottom: 14, left: 16 }}>
                      <p style={{ margin: 0, fontSize: 18, fontWeight: 900, color: "#fff" }}>Torre Zaia</p>
                      <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,.7)" }}>Lomas de Angelópolis III</p>
                    </div>
                  </div>
                  <div style={{ padding: "16px 16px 20px" }}>
                    <p style={{ margin: "0 0 6px", fontSize: 12, color: "#6b7280" }}>📍 San Andrés Cholula, Puebla</p>
                    <p style={{ margin: "0 0 10px", fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>Torre de 40 departamentos. Entrega Dic 2027.</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 17, fontWeight: 900, color: "#C8102E" }}>Desde $2,056,025</span>
                      <span style={{ fontSize: 12, color: "#C8102E", fontWeight: 700 }}>Ver más →</span>
                    </div>
                  </div>
                </div>
              </a>

              {/* Equiah */}
              <a href="/equiah" style={{ textDecoration: "none" }}>
                <div style={{ borderRadius: 16, overflow: "hidden", background: "#fff", border: "1px solid #f3f4f6", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", transition: "transform .2s" }}
                  onMouseOver={e => e.currentTarget.style.transform="translateY(-4px)"}
                  onMouseOut={e => e.currentTarget.style.transform="translateY(0)"}>
                  <div style={{ height: 200, background: "#2d3a2e", position: "relative", overflow: "hidden" }}>
                    <img src="https://equiah.com/app-assets/images/banner-vive-01.jpg" alt="Equiah" loading="lazy" decoding="async"
                      style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,26,46,.8), transparent)" }} />
                    <div style={{ position: "absolute", top: 10, left: 10 }}>
                      <span style={{ background: "#2d3a2e", color: "#a8d4a6", border: "1px solid #a8d4a6", padding: "3px 10px", borderRadius: 99, fontSize: 10, fontWeight: 800 }}>DEPTOS. Y TERRENOS</span>
                    </div>
                    <div style={{ position: "absolute", bottom: 14, left: 16 }}>
                      <p style={{ margin: 0, fontSize: 18, fontWeight: 900, color: "#fff" }}>Equiah</p>
                      <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,.7)" }}>Villa Sustentable · Nativitas, Tlaxcala</p>
                    </div>
                  </div>
                  <div style={{ padding: "16px 16px 20px" }}>
                    <p style={{ margin: "0 0 6px", fontSize: 12, color: "#6b7280" }}>📍 Junto a Val'Quirico, 18 km de Cholula</p>
                    <p style={{ margin: "0 0 10px", fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>{equiahInventory.DEPARTAMENTOS.length} departamentos y {equiahInventory.LOTES.length} lotes listados (uno condicionado).</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 17, fontWeight: 900, color: "#C8102E" }}>Desde {equiahInventory.fmt(equiahInventory.minPrecio(equiahInventory.DEPARTAMENTOS))}</span>
                      <span style={{ fontSize: 12, color: "#C8102E", fontWeight: 700 }}>Ver más →</span>
                    </div>
                  </div>
                </div>
              </a>

              {/* Bau22 */}
              <a href="/bau22" style={{ textDecoration: "none" }}>
                <div style={{ borderRadius: 16, overflow: "hidden", background: "#fff", border: "1px solid #f3f4f6", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", transition: "transform .2s" }}
                  onMouseOver={e => e.currentTarget.style.transform="translateY(-4px)"}
                  onMouseOut={e => e.currentTarget.style.transform="translateY(0)"}>
                  <div style={{ height: 200, background: "#0d0d0d", position: "relative", overflow: "hidden" }}>
                    <img src="https://res.cloudinary.com/djq3wl79q/image/upload/v1781896677/fachada_noche_znady9.jpg" alt="Bau22" loading="lazy" decoding="async"
                      style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.75 }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,.8), transparent)" }} />
                    <div style={{ position: "absolute", top: 10, left: 10 }}>
                      <span style={{ background: "#065f46", color: "#fff", padding: "3px 10px", borderRadius: 99, fontSize: 10, fontWeight: 800 }}>ENTREGA INMEDIATA</span>
                    </div>
                    <div style={{ position: "absolute", bottom: 14, left: 16 }}>
                      <p style={{ margin: 0, fontSize: 18, fontWeight: 900, color: "#fff" }}>Bau22</p>
                      <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,.7)" }}>Un proyecto de Valor City</p>
                    </div>
                  </div>
                  <div style={{ padding: "16px 16px 20px" }}>
                    <p style={{ margin: "0 0 6px", fontSize: 12, color: "#6b7280" }}>📍 Lomas de Angelópolis, Puebla</p>
                    <p style={{ margin: "0 0 10px", fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>4 prototipos. 6 unidades disponibles.</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 17, fontWeight: 900, color: "#C8102E" }}>Desde $2,595,120</span>
                      <span style={{ fontSize: 12, color: "#C8102E", fontWeight: 700 }}>Ver más →</span>
                    </div>
                  </div>
                </div>
              </a>

              {/* Rincón de los Sueños */}
              <a href="/rincon-de-los-suenos" style={{ textDecoration: "none" }}>
                <div style={{ borderRadius: 16, overflow: "hidden", background: "#fff", border: "2px solid #C8102E", boxShadow: "0 2px 12px rgba(200,16,46,0.1)", transition: "transform .2s", position: "relative" }}
                  onMouseOver={e => e.currentTarget.style.transform="translateY(-4px)"}
                  onMouseOut={e => e.currentTarget.style.transform="translateY(0)"}>
                  <div style={{ position: "absolute", top: 10, right: 10, zIndex: 2, background: "#C8102E", color: "#fff", padding: "4px 10px", borderRadius: 99, fontSize: 10, fontWeight: 800 }}>
                    ¡NUEVO!
                  </div>
                  <div style={{ height: 200, background: "#0d0d0d", position: "relative", overflow: "hidden" }}>
                    <img src="https://res.cloudinary.com/djq3wl79q/image/upload/v1781643422/IMG_0471_tcehkb.webp" alt="Rincón de los Sueños" loading="lazy" decoding="async"
                      style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.75 }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,.8), transparent)" }} />
                    <div style={{ position: "absolute", top: 10, left: 10 }}>
                      <span style={{ background: "#065f46", color: "#fff", padding: "3px 10px", borderRadius: 99, fontSize: 10, fontWeight: 800 }}>ENTREGA INMEDIATA</span>
                    </div>
                    <div style={{ position: "absolute", bottom: 14, left: 16 }}>
                      <p style={{ margin: 0, fontSize: 18, fontWeight: 900, color: "#fff" }}>Rincón de los Sueños</p>
                      <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,.7)" }}>Ex Hacienda Chapulco, Puebla</p>
                    </div>
                  </div>
                  <div style={{ padding: "16px 16px 20px" }}>
                    <p style={{ margin: "0 0 6px", fontSize: 12, color: "#6b7280" }}>📍 Los Héroes de Puebla, Heroica Puebla</p>
                    <p style={{ margin: "0 0 10px", fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>Solo 3 casas disponibles. Privada de 7 viviendas.</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 17, fontWeight: 900, color: "#C8102E" }}>Desde $2,089,000</span>
                      <span style={{ fontSize: 12, color: "#C8102E", fontWeight: 700 }}>Ver más →</span>
                    </div>
                  </div>
                </div>
              </a>

            </div>
          </div>
        </div>
        {/* BENEFICIOS */}
        <div className="sec-pad" style={{ padding: "72px 32px", background: "#fff" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <p style={{ fontSize: 11, color: "#C8102E", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 10px" }}>Por qué elegirnos</p>
              <h2 className="sec-title" style={{ fontSize: 36, fontWeight: 900, color: "#1a1a2e", margin: 0 }}>Beneficios Emporio</h2>
            </div>
            <div className="beneficios-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {BENEFICIOS.map((b, i) => (
                <div key={i} style={{ background: "#fafafa", borderRadius: 16, padding: "28px 24px", border: "1px solid #f3f4f6" }}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>{b.icon}</div>
                  <h3 style={{ fontSize: 15, fontWeight: 800, color: "#1a1a2e", margin: "0 0 8px" }}>{b.title}</h3>
                  <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7, margin: 0 }}>{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CÓMO FUNCIONA */}
        <div className="sec-pad" style={{ padding: "72px 32px", background: "#1a1a2e" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <p style={{ fontSize: 11, color: "#C8102E", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 10px" }}>El proceso</p>
              <h2 className="sec-title" style={{ fontSize: 36, fontWeight: 900, color: "#fff", margin: 0 }}>¿Cómo funciona?</h2>
            </div>
            <div className="pasos-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
              {PASOS.map((paso, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: "24px 16px", textAlign: "center" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#C8102E", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, margin: "0 auto 14px" }}>{paso.num}</div>
                  <h4 style={{ fontSize: 12, fontWeight: 700, color: "#fff", margin: "0 0 6px", lineHeight: 1.4 }}>{paso.title}</h4>
                  <p style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, margin: 0 }}>{paso.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RESEÑAS */}
        <div className="sec-pad" style={{ padding: "72px 32px", background: "#fafafa" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <p style={{ fontSize: 11, color: "#C8102E", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 10px" }}>Lo que dicen</p>
              <h2 className="sec-title" style={{ fontSize: 36, fontWeight: 900, color: "#1a1a2e", margin: 0 }}>Clientes satisfechos</h2>
            </div>
            <div className="resenas-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {[
                { nombre: "Adriana Miron",   texto: "La inmobiliaria siempre está atenta, Carlos es muy amable igual que María José. Escucharon mis necesidades y me apoyaron con lo que les pedía." },
                { nombre: "Eduardo Alarcon", texto: "Estoy estrenando mi propiedad y Emporio Inmobiliario me guió, asesoró y acompañó en todo el proceso. ¡Muy recomendables!" },
                { nombre: "Jeann Zel",       texto: "Muy confiables, visitaron mi propiedad y la compartieron enseguida. En menos de 1 mes logramos tener un trato." },
              ].map((r, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "28px 24px", border: "1px solid #f3f4f6" }}>
                  <div style={{ display: "flex", gap: 2, marginBottom: 12 }}>
                    {[...Array(5)].map((_, j) => <span key={j} style={{ color: "#f59e0b", fontSize: 14 }}>★</span>)}
                  </div>
                  <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.8, margin: "0 0 16px", fontStyle: "italic" }}>"{r.texto}"</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#C8102E", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{r.nombre[0]}</div>
                    <div>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#1a1a2e" }}>{r.nombre}</p>
                      <p style={{ margin: 0, fontSize: 11, color: "#9ca3af" }}>⭐ Reseña verificada Google</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BLINDAJE LEGAL */}
        <div className="sec-pad" style={{ padding: "72px 32px", background: "#1a1a2e", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,16,46,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
              <div>
                <p style={{ fontSize: 11, color: "#C8102E", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 10px" }}>Nuevo servicio</p>
                <h2 className="sec-title" style={{ fontSize: 36, fontWeight: 900, color: "#fff", margin: "0 0 8px" }}>Emporio <span style={{ color: "#C8102E" }}>Blindaje Legal</span></h2>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", margin: 0, maxWidth: 480, lineHeight: 1.6 }}>Renta tu inmueble con protección jurídica total. Investigamos al candidato, elaboramos el contrato y te respaldamos si algo falla.</p>
              </div>
              <a href="/blindaje-legal" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#fca5a5", fontWeight: 700, fontSize: 14, textDecoration: "none", whiteSpace: "nowrap" }}>Ver todo el servicio →</a>
            </div>
            <div className="blindaje-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
              {[
                { icon: "🔍", title: "Investigación completa",    desc: "Ingresos, referencias personales, laborales y familiares, antecedentes jurídicos (Buró México) y validación de documentos." },
                { icon: "📄", title: "Contrato blindado",         desc: "Elaborado por especialistas. Jurídicamente sólido desde la primera cláusula." },
                { icon: "🛡️", title: "Póliza jurídica formal",   desc: "Cobertura activa durante los 12 meses de vigencia del arrendamiento." },
                { icon: "⚖️", title: "Recuperación del inmueble", desc: "Si el inquilino incumple, activamos el proceso extrajudicial y judicial con nuestro despacho aliado." },
              ].map((item, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: "24px 20px" }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>{item.title}</h4>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <a href="/blindaje-legal" style={{ background: "#C8102E", color: "#fff", padding: "13px 24px", borderRadius: 10, fontWeight: 800, fontSize: 14, textDecoration: "none" }}>🛡️ Conocer Emporio Blindaje Legal</a>
              <a href="https://app.emporioinmobiliario.com.mx/registro-propietario" target="_blank" rel="noreferrer" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.8)", padding: "13px 24px", borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)" }}>🏠 Registrar mi propiedad →</a>
              <a href="https://app.emporioinmobiliario.com.mx/solicitud-inquilino" target="_blank" rel="noreferrer" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.8)", padding: "13px 24px", borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)" }}>🔑 Soy inquilino →</a>
            </div>
          </div>
        </div>


        {/* VERIDADA */}
        <div className="sec-pad" style={{ padding: "64px 32px", background: "#f8f9fa" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: "40px 40px", border: "1px solid #f3f4f6", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 32 }}>
              <div style={{ flex: 1, minWidth: 280 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff0f2", border: "1px solid #fecdd3", padding: "5px 12px", borderRadius: 99, marginBottom: 16 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C8102E", display: "inline-block" }} />
                  <span style={{ fontSize: 10, color: "#C8102E", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>Nuevo · Por Emporio Inmobiliario</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 36, height: 36, background: "#C8102E", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ color: "#fff", fontWeight: 900, fontSize: 18 }}>V</span>
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 900, color: "#1a1a2e", margin: 0 }}>Veridada</h3>
                </div>
                <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.7, margin: "0 0 8px", maxWidth: 480 }}>
                  ¿Vas a comprar una propiedad? Antes de dar tu enganche, verifica que los documentos estén en orden.
                  Veridada revisa escritura, predial, agua, CLG y más — y emite un sello de validación verificable.
                </p>
                <p style={{ fontSize: 13, color: "#9ca3af", margin: 0 }}>Validación documental inmobiliaria en Puebla.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
                <a href="https://veridada.mx" target="_blank" rel="noreferrer"
                  style={{ background: "#C8102E", color: "#fff", padding: "13px 28px", borderRadius: 10, fontWeight: 800, fontSize: 14, textDecoration: "none", whiteSpace: "nowrap" }}>
                  ✅ Verificar una propiedad
                </a>
                <a href="https://veridada.mx/como-funciona" target="_blank" rel="noreferrer"
                  style={{ color: "#C8102E", fontWeight: 600, fontSize: 13, textDecoration: "none" }}>
                  ¿Cómo funciona? →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* CTA FINAL */}
        <div className="sec-pad" style={{ padding: "72px 32px", background: "#C8102E", textAlign: "center" }}>
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            <h2 className="cta-title" style={{ fontSize: 38, fontWeight: 900, color: "#fff", margin: "0 0 16px", lineHeight: 1.1 }}>¿Listo para dar el siguiente paso?</h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", margin: "0 0 36px", lineHeight: 1.7 }}>Ya sea que quieras vender, rentar o encontrar tu próxima casa, estamos aquí para ayudarte.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="https://wa.me/522222573237" target="_blank" rel="noreferrer" style={{ background: "#fff", color: "#C8102E", padding: "14px 28px", borderRadius: 12, fontWeight: 800, fontSize: 15, textDecoration: "none" }}>💬 Escríbenos por WhatsApp</a>
              <a href="/propiedades" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "14px 28px", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none", border: "1px solid rgba(255,255,255,0.3)" }}>Ver propiedades →</a>
            </div>
          </div>
        </div>

        <Footer />

        <a href="https://wa.me/522222573237" target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: 24, right: 24, background: "#25d366", color: "#fff", width: 56, height: 56, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, boxShadow: "0 4px 16px rgba(0,0,0,0.2)", textDecoration: "none", zIndex: 100 }}>💬</a>
      </div>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const { createClient } = await import("@supabase/supabase-js");
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );

    const { data, error } = await supabase
      .from("propiedades")
      .select("*")
      .in("status", ["published", "reserved"]);

    if (error) throw error;

    // Solo propiedades con al menos 1 foto se pueden volver "destacadas",
    // para que ninguna tarjeta se vea vacía en el home. Dentro de ese grupo,
    // la elección es al azar cada vez que se carga la página, así con el
    // tiempo va rotando por todo el catálogo (no se queda fijo en las mismas).
    const conFoto = (data || []).filter(p => Array.isArray(p.fotos) && p.fotos.length > 0);
    const aleatorias = conFoto.sort(() => Math.random() - 0.5).slice(0, 3);

    return { props: { propiedadesDestacadas: aleatorias } };
  } catch (e) {
    return { props: { propiedadesDestacadas: [] } };
  }
}
