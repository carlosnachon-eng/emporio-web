import { useState } from "react";
import inventory from "../lib/equiahInventory.cjs";

const { LIST_DATE, DEPARTAMENTOS, LOTES, ENCINO, SAUCE, IMMEDIATOS, EDIFICIOS, fmt, fmtM2, minPrecio } = inventory;
const whatsapp = text => "https://wa.me/522222573237?text=" + encodeURIComponent(text);
const green = "#2d3a2e";
const red = "#C8102E";

function UnitCard({ dep }) {
  const inmediata = dep.entrega === "Inmediata";
  return (
    <article className="eq-unit">
      <div className="eq-card-top">
        <div><span className="eq-kicker">{dep.modelo} · Nivel {dep.nivel}</span><h4>Departamento {dep.id}</h4></div>
        {inmediata && <span className="eq-ready">{dep.modelo === "Encino" ? "Avalúo inmediato" : "Entrega inmediata"}</span>}
      </div>
      <p className="eq-price">{fmt(dep.precio)} <small>MXN</small></p>
      <p className="eq-summary">{dep.recamaras} recámaras · {fmtM2(dep.m2)} m² de construcción</p>
      {dep.terceraRecamara && <p className="eq-feature">Opción a 3ª recámara en roof garden</p>}
      <dl className="eq-metrics">
        <div><dt>Jardín privado</dt><dd>{dep.jardin ? fmtM2(dep.jardin) + " m²" : "—"}</dd></div>
        <div><dt>Roof garden sin techar</dt><dd>{dep.roof ? fmtM2(dep.roof) + " m²" : "—"}</dd></div>
        <div><dt>Estacionamiento no privativo</dt><dd>{fmtM2(dep.cajonesM2)} m²</dd></div>
        <div><dt>Bodega</dt><dd>{typeof dep.bodega === "number" ? fmtM2(dep.bodega) + " m²" : dep.bodega}</dd></div>
        <div><dt>Superficie total reportada</dt><dd>{fmtM2(dep.total)} m²</dd></div>
        <div><dt>{dep.modelo === "Encino" ? "Entrega para avalúo" : "Entrega"}</dt><dd>{dep.entrega}</dd></div>
      </dl>
      <p className="eq-observation">{dep.nota}</p>
      <a className="eq-contact" href={whatsapp("Hola, me interesa el departamento " + dep.id + " (" + dep.modelo + ") de Equiah. ¿Me comparten disponibilidad y condiciones?")} target="_blank" rel="noreferrer" data-proyecto-cta={"equiah-depto-" + dep.id}>Consultar {dep.id} por WhatsApp</a>
    </article>
  );
}

export default function EquiahAvailability() {
  const [filter, setFilter] = useState("todos");
  const [building, setBuilding] = useState(null);
  const filteredByType = DEPARTAMENTOS.filter(dep =>
    filter === "todos" || (filter === "inmediatos" ? dep.entrega === "Inmediata" : dep.modelo === filter));
  const visible = filteredByType.filter(dep => !building || dep.id.startsWith(building));
  const chooseType = next => { setFilter(next); setBuilding(null); };
  const chooseBuilding = next => { setFilter("todos"); setBuilding(current => current === next ? null : next); };
  return (
    <section id="disponibilidad" className="eq-inventory">
      <style jsx global>{`
        .eq-inventory{padding:72px 32px;background:#fafafa;scroll-margin-top:76px;color:#1a1a2e}
        .eq-inventory-inner{max-width:1100px;margin:auto}
        .eq-inventory h2{font-size:clamp(27px,4vw,36px);font-weight:900;line-height:1.15;margin:0 0 10px}
        .eq-inventory h3{font-size:22px;font-weight:800;margin:30px 0 16px}
        .eq-inventory p{line-height:1.55}
        .eq-kicker{color:${red};font-size:11px;font-weight:800;letter-spacing:.075em;text-transform:uppercase}
        .eq-intro{color:#5b645f;font-size:15px;margin-bottom:24px}
        .eq-map-grid{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:24px;align-items:stretch;margin:24px 0 30px}
        .eq-map{position:relative;aspect-ratio:780/584;border-radius:16px;overflow:hidden;border:1px solid #dfe5de;background:#e4e9df}
        .eq-map img{display:block;width:100%;height:100%;object-fit:contain}
        .eq-pin{position:absolute;transform:translate(-50%,-50%);width:34px;height:34px;border-radius:50%;border:2px solid white;box-shadow:0 2px 7px #0008;background:${green};color:white;font-size:15px;font-weight:800;cursor:pointer}
        .eq-pin[aria-pressed=true]{background:${red};box-shadow:0 0 0 3px #fff,0 3px 10px #0009}
        .eq-map-panel{background:${green};color:white;border-radius:16px;padding:26px;display:flex;flex-direction:column;justify-content:center;min-width:0}
        .eq-map-panel h3{margin:0 0 12px;font-size:22px}
        .eq-map-panel p{font-size:14px;color:#e3e9e0;margin-bottom:14px}
        .eq-building-buttons,.eq-filters{display:flex;flex-wrap:wrap;gap:8px}
        .eq-building-buttons button,.eq-filters button{font:inherit;font-size:13px;font-weight:700;cursor:pointer;border:1px solid #d2d9d1;border-radius:8px;padding:10px 14px;background:white;color:${green}}
        .eq-building-buttons button[aria-pressed=true],.eq-filters button[aria-pressed=true]{background:${red};border-color:${red};color:white}
        .eq-building-buttons button{min-width:42px}
        .eq-selection{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin:16px 0;color:#536057;font-size:14px;font-weight:600}
        .eq-selection button{font:inherit;background:none;border:0;color:${red};text-decoration:underline;cursor:pointer}
        .eq-card-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px}
        .eq-unit{min-width:0;background:white;border:1px solid #e1e5df;border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:12px;box-shadow:0 4px 16px #1a2b1a0a}
        .eq-card-top{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px}
        .eq-card-top h4{font-size:20px;margin:4px 0 0;font-weight:800}
        .eq-ready{padding:4px 9px;border-radius:6px;font-size:11px;font-weight:800;background:#dfefdc;color:#245b2c}
        .eq-price{font-weight:900;font-size:clamp(21px,2.35vw,27px);color:${red};margin:0}
        .eq-price small{font-size:11px;color:#5b645f;font-weight:600}
        .eq-summary{font-size:13px;color:#536057;font-weight:600;margin:0}
        .eq-feature{font-size:12px;font-weight:800;color:#285e34;background:#e8f2e5;border-radius:6px;padding:7px 9px}
        .eq-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0;padding:12px 0;border-top:1px solid #e6e9e4;border-bottom:1px solid #e6e9e4}
        .eq-metrics dt{font-size:11px;line-height:1.4;color:#69736b}
        .eq-metrics dd{font-size:13px;font-weight:700;line-height:1.45;margin:3px 0 0;overflow-wrap:anywhere}
        .eq-observation{margin:0;font-size:12px;color:#536057;flex:1}
        .eq-contact{display:block;text-align:center;background:${green};color:white;text-decoration:none;border-radius:8px;font-size:13px;font-weight:800;padding:12px 8px;margin-top:auto}
        .eq-contact:hover{background:#425845}
        .eq-inventory button:focus-visible,.eq-inventory a:focus-visible{outline:3px solid #d99828;outline-offset:3px}
        .eq-lots{padding-top:56px;scroll-margin-top:74px}
        .eq-note{font-size:12px;color:#536057;margin:16px 0 0}
        @media(max-width:768px){.eq-inventory{padding:48px 16px}.eq-map-grid{grid-template-columns:1fr;gap:12px}.eq-map-panel{padding:20px}.eq-pin{width:30px;height:30px}.eq-card-grid{grid-template-columns:1fr}.eq-lots{padding-top:36px}}
      `}</style>
      <div className="eq-inventory-inner">
        <p className="eq-kicker">Lista de precios · {LIST_DATE}</p>
        <h2>Encuentra tu departamento en Equiah</h2>
        <p className="eq-intro">{DEPARTAMENTOS.length} departamentos disponibles: {ENCINO.length} Encino y {SAUCE.length} Sauce. {IMMEDIATOS.length} opciones con fecha inmediata según lista del desarrollador.</p>
        <div className="eq-map-grid">
          <div className="eq-map">
            <img src="/images/equiah/aerea-diciembre-2026.jpg" alt="Vista aérea de Equiah; edificios de departamentos A a G" width="780" height="584" loading="lazy" />
            {EDIFICIOS.map(b => <button key={b.id} type="button" className="eq-pin" style={{ left: b.x + "%", top: b.y + "%" }} onClick={() => chooseBuilding(b.id)} aria-label={"Ver edificio " + b.id} aria-pressed={building === b.id}>{b.id}</button>)}
          </div>
          <div className="eq-map-panel">
            <h3>Ubica tu edificio</h3>
            <p>Selecciona una letra en la vista aérea o en los botones para ver los departamentos disponibles de ese edificio.</p>
            <div className="eq-building-buttons" aria-label="Filtrar por edificio">
              {EDIFICIOS.map(b => <button key={b.id} type="button" onClick={() => chooseBuilding(b.id)} aria-pressed={building === b.id} aria-label={"Edificio " + b.id}>{b.id}</button>)}
            </div>
            <p style={{margin:"16px 0 0",fontSize:12}}>A–D · Encino | E–G · Sauce. Vista aérea proporcionada por el desarrollo; ubicación indicativa.</p>
          </div>
        </div>
        <div className="eq-filters" aria-label="Filtrar departamentos">
          {[["todos", "Todos (" + DEPARTAMENTOS.length + ")"], ["inmediatos", "Fecha inmediata (" + IMMEDIATOS.length + ")"], ["Encino", "Encino (" + ENCINO.length + ")"], ["Sauce", "Sauce (" + SAUCE.length + ")"]].map(([value,label]) =>
            <button type="button" key={value} aria-pressed={filter === value && !building} onClick={() => chooseType(value)}>{label}</button>)}
        </div>
        <div className="eq-selection"><span role="status">{visible.length} {visible.length === 1 ? "departamento" : "departamentos"}{building ? " · Edificio " + building : ""}</span>{(building || filter !== "todos") && <button type="button" onClick={() => chooseType("todos")}>Quitar filtro</button>}</div>
        <div className="eq-card-grid">{visible.map(dep => <UnitCard key={dep.id} dep={dep}/>)}</div>
        <p className="eq-note">Precios de lista en MXN, sujetos a cambio sin previo aviso y a confirmación de disponibilidad. Para Encino, las fechas indicadas corresponden a entrega para avalúo; confirma con un asesor la entrega física. Los m² totales son los reportados por el desarrollo; los cajones no son privativos. Las condiciones pueden adaptarse al enganche y esquema de pago. La tercera recámara es opcional; consulta condiciones.</p>

        <div id="terrenos" className="eq-lots">
          <p className="eq-kicker">A tu medida · Terrenos residenciales</p>
          <h2>Construye tu hogar en Equiah</h2>
          <p className="eq-intro">{LOTES.length} lotes listados, uno condicionado a la venta de otro. Desde {fmt(minPrecio(LOTES), 2)} MXN.</p>
          <div className="eq-card-grid">{LOTES.map(lote => (
            <article key={lote.id} className="eq-unit">
              <div className="eq-card-top"><div><span className="eq-kicker">Terreno residencial</span><h4>Lote {lote.id}</h4></div>{lote.condicionado && <span className="eq-ready">Venta condicionada</span>}</div>
              <p className="eq-price">{fmt(lote.precio,2)} <small>MXN</small></p>
              <p className="eq-summary">{fmt(lote.precioM2)} MXN por m² privativo</p>
              <dl className="eq-metrics">
                <div><dt>Superficie privativa</dt><dd>{fmtM2(lote.privativos)} m²</dd></div>
                <div><dt>Superficie común</dt><dd>{fmtM2(lote.comunes)} m²</dd></div>
                <div><dt>Total reportado</dt><dd>{fmtM2(lote.total)} m²</dd></div>
              </dl>
              <p className="eq-observation">{lote.condicionado ? "Solo se vende si se vende el lote 2." : "Precio calculado sobre los m² privativos."}</p>
              <a className="eq-contact" href={whatsapp("Hola, me interesa el lote " + lote.id + " en Equiah. ¿Me comparten disponibilidad y condiciones?")} target="_blank" rel="noreferrer" data-proyecto-cta={"equiah-lote-" + lote.id}>Consultar lote {lote.id} por WhatsApp</a>
            </article>
          ))}</div>
          <p className="eq-note">Los precios de terrenos se calculan multiplicando únicamente los m² privativos por el precio por m² de la lista de diciembre de 2026. Superficies totales redondeadas según la lista. Precios y disponibilidad sujetos a confirmación.</p>
        </div>
      </div>
    </section>
  );
}
