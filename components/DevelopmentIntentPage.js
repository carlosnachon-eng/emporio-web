import Head from "next/head";
import Navbar from "./Navbar";
import Footer from "./Footer";
import DevelopmentLinks from "./DevelopmentLinks";

const origin = "https://www.emporioinmobiliario.com.mx";
const red = "#C8102E";
const linkStyle = { color: red, fontWeight: 700, textDecoration: "none" };

export default function DevelopmentIntentPage({ data }) {
  const canonical = origin + data.path;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: data.h1, description: data.description, url: canonical,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: data.items.map((item, index) => ({
        "@type": "ListItem", position: index + 1, name: item.nombre, url: origin + item.href,
      })),
    },
  };
  const breadcrumbs = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: origin + "/" },
      { "@type": "ListItem", position: 2, name: "Desarrollos", item: origin + "/desarrollos" },
      { "@type": "ListItem", position: 3, name: data.h1, item: canonical },
    ],
  };
  const whatsApp = "https://wa.me/522222573237?text=" + encodeURIComponent("Hola, busco " + data.h1.toLowerCase() + ". ¿Me pueden confirmar precios y disponibilidad?");
  return (
    <>
      <Head>
        <title>{data.title}</title>
        <meta name="description" content={data.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={data.title} />
        <meta property="og:description" content={data.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={data.items[0].imagen} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      </Head>
      <div style={{ fontFamily: "'Montserrat', sans-serif", background: "#fff", minHeight: "100vh", color: "#1a1a2e" }}>
        <Navbar />
        <main>
          <section style={{ padding: "48px 24px", background: "#fff6f6" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <nav aria-label="Ruta de navegación" style={{ fontSize: 13, marginBottom: 20 }}>
                <a href="/" style={linkStyle}>Inicio</a> / <a href="/desarrollos" style={linkStyle}>Desarrollos</a>
              </nav>
              <h1 style={{ fontSize: "clamp(30px, 5vw, 46px)", lineHeight: 1.15, margin: "0 0 16px", maxWidth: 840 }}>{data.h1}</h1>
              <p style={{ maxWidth: 800, lineHeight: 1.75, color: "#4b5563", fontSize: 16, margin: "0 0 24px" }}>{data.intro}</p>
              <a href="#proyectos" style={{ display: "inline-block", padding: "13px 20px", background: red, color: "#fff", borderRadius: 10, fontWeight: 800, textDecoration: "none" }}>Comparar proyectos ↓</a>
            </div>
          </section>
          <section id="proyectos" style={{ padding: "48px 24px", background: "#fafafa" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <h2 style={{ fontSize: 26, margin: "0 0 20px" }}>Ubicación, precio y entrega</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 24 }}>
                {data.items.map(item => (
                  <article key={item.href} style={{ display: "flex", flexDirection: "column", background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden" }}>
                    <a href={item.href} aria-label={"Conocer " + item.nombre}>
                      <img src={item.imagen} alt={item.nombre} width="550" height="240" loading="lazy" decoding="async" style={{ width: "100%", height: 240, objectFit: "cover", display: "block", background: "#f3f4f6" }} />
                    </a>
                    <div style={{ padding: 24, display: "flex", flexDirection: "column", flex: 1 }}>
                      <h3 style={{ margin: "0 0 8px", fontSize: 23 }}><a style={{ color: "#1a1a2e", textDecoration: "none" }} href={item.href}>{item.nombre}</a></h3>
                      <p style={{ fontSize: 14, color: "#6b7280", margin: "0 0 18px" }}>{item.lugar}</p>
                      <strong style={{ color: red, fontSize: 23 }}>Desde {item.precio} MXN</strong>
                      <p style={{ fontSize: 14, fontWeight: 700, margin: "10px 0" }}>{item.entrega}</p>
                      <p style={{ fontSize: 14, lineHeight: 1.7, color: "#4b5563", margin: "0 0 20px" }}>{item.detalle}</p>
                      <a href={item.href} style={{ ...linkStyle, marginTop: "auto" }}>Ver unidades y detalles de {item.nombre} →</a>
                    </div>
                  </article>
                ))}
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: "#6b7280", margin: "16px 0 0" }}>Precios de lista publicados, sujetos a cambio. Confirma disponibilidad, condiciones comerciales, costo total y fecha de entrega antes de reservar.</p>
            </div>
          </section>
          <section style={{ padding: "48px 24px", maxWidth: 1100, margin: "0 auto" }}>
            <h2 style={{ fontSize: 26, margin: "0 0 20px" }}>{data.section}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 20 }}>
              {data.steps.map(([title, body]) => <section key={title} style={{ borderTop: "3px solid #C8102E", paddingTop: 16 }}><h3 style={{ fontSize: 18, margin: "0 0 8px" }}>{title}</h3><p style={{ color: "#4b5563", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{body}</p></section>)}
            </div>
            <p style={{ margin: "24px 0 0", fontSize: 14 }}><a style={linkStyle} href={data.alternate.href}>{data.alternate.label} →</a></p>
          </section>
          <section style={{ padding: "36px 24px", background: "#111827", color: "#fff" }}>
            <div style={{ maxWidth: 1052, margin: "0 auto" }}>
              <h2 style={{ fontSize: 25, margin: "0 0 12px" }}>Agenda una visita con Emporio Inmobiliario</h2>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "#d1d5db", margin: "0 0 18px" }}>Cuéntanos tu presupuesto, zona y fecha ideal. Te ayudamos a comparar unidades y confirmar condiciones directamente.</p>
              <a href={whatsApp} target="_blank" rel="noreferrer" style={{ display: "inline-block", background: red, padding: "13px 20px", color: "#fff", borderRadius: 10, fontWeight: 800, textDecoration: "none" }}>Consultar por WhatsApp</a>
            </div>
          </section>
          <DevelopmentLinks exclude={data.path} />
        </main>
        <Footer />
      </div>
    </>
  );
}
