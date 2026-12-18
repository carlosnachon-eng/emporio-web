const inventory = require("./equiahInventory.cjs");

const preventa = inventory.DEPARTAMENTOS.filter(unit => unit.entrega !== "Inmediata");
const inmediatos = inventory.IMMEDIATOS;

const imageZaia = "https://res.cloudinary.com/djq3wl79q/image/upload/v1779506032/HEM4_-_Fachada_1_btjb4r.png";
const imageBau = "https://res.cloudinary.com/djq3wl79q/image/upload/v1781896677/fachada_noche_znady9.jpg";
const imageEquiah = "https://equiah.com/app-assets/images/banner-vive-01.jpg";
const equiahOption = (units, delivery, detail) => ({
  nombre: "Equiah Villa Sustentable",
  href: "/equiah",
  lugar: "Nativitas, Tlaxcala · junto a Val'Quirico",
  precio: inventory.fmt(inventory.minPrecio(units)),
  entrega: delivery,
  detalle: detail,
  imagen: imageEquiah,
});

const INTENTS = {
  preventa: {
    path: "/departamentos-en-preventa-puebla",
    title: "Departamentos en preventa en Puebla y alrededores | Emporio",
    h1: "Departamentos en preventa en Puebla y alrededores",
    description: "Compara departamentos en preventa en Lomas de Angelópolis y el corredor Puebla–Tlaxcala: Torre Zaia y Equiah, con precios de referencia, fechas y asesoría.",
    intro: "Si puedes esperar para recibir tu departamento, compara fechas previstas, precio total y esquema de pagos. Tenemos proyectos en Lomas de Angelópolis III y, como alternativa cerca de Puebla, en Nativitas, Tlaxcala.",
    items: [
      { nombre: "Torre Zaia", href: "/torre-zaia", lugar: "Lomas de Angelópolis III · San Andrés Cholula", precio: "$2,056,025", entrega: "Proyectada: diciembre de 2027", detalle: "Seis tipologías, desde lofts hasta dúplex. Esquema de preventa con enganche anunciado desde el 10%; confirma condiciones vigentes.", imagen: imageZaia },
      ...(preventa.length ? [equiahOption(preventa, "Fechas de marzo a diciembre de 2027", preventa.length + " departamentos Encino y Sauce con fechas futuras según la lista de " + inventory.LIST_DATE.toLowerCase() + ". Consulta la fecha específica de cada unidad.")] : []),
    ],
    section: "Qué comparar antes de reservar una preventa",
    steps: [
      ["Presupuesto inicial", "Solicita el calendario de enganche, pagos durante la construcción y saldo a la entrega; compara el costo total, no solo el primer pago."],
      ["Fecha y condiciones", "Identifica cuándo se prevé la entrega, qué fecha establece el contrato y cómo se documentan cambios de plazo."],
      ["Departamento específico", "Confirma metraje privativo, accesorios incluidos, estacionamiento, plano de la unidad y disponibilidad antes de reservar."],
    ],
    alternate: { href: "/blog/guia-comprar-departamento-preventa-puebla-2026", label: "Guía para comprar un departamento en preventa" },
  },
  inmediata: {
    path: "/departamentos-entrega-inmediata-puebla",
    title: "Departamentos de entrega inmediata en Puebla y alrededores | Emporio",
    h1: "Departamentos de entrega inmediata en Puebla y alrededores",
    description: "Compara departamentos nuevos con entrega inmediata en Lomas de Angelópolis y cerca de Val'Quirico. Conoce Bau22, Equiah, precios y disponibilidad.",
    intro: "Si buscas mudarte pronto o recibir un departamento terminado, conoce los proyectos con unidades anunciadas para entrega inmediata. Compara las opciones en Puebla y en el corredor vecino de Tlaxcala.",
    items: [
      { nombre: "Bau22", href: "/bau22", lugar: "Lomas de Angelópolis, Puebla", precio: "$2,595,120", entrega: "Inmediata, sujeta a disponibilidad", detalle: "Cuatro prototipos de departamento, roof garden, Salón del Chef y otras amenidades. Confirma qué unidad puedes visitar.", imagen: imageBau },
      ...(inmediatos.length ? [equiahOption(inmediatos, "Inmediata, según lista de " + inventory.LIST_DATE.toLowerCase(), inmediatos.length + " unidades listadas: " + inmediatos.map(unit => unit.modelo + " " + unit.id).join(", ") + ". Verifica precio, equipamiento y disponibilidad.")] : []),
    ],
    section: "Qué revisar para una entrega inmediata",
    steps: [
      ["Visita la unidad", "Pide recorrer el departamento específico, revisar acabados, superficies y equipamiento incluido."],
      ["Calcula el costo total", "Confirma precio vigente, gastos de la operación, mantenimiento y las condiciones de pago o crédito aplicables."],
      ["Planea la entrega", "Solicita información sobre documentación, firma, escrituración y disponibilidad de llaves; entrega inmediata no significa entrega de llaves el mismo día."],
    ],
    alternate: { href: "/rincon-de-los-suenos", label: "¿Prefieres una casa? Conoce Rincón de los Sueños en Ex Hacienda Chapulco" },
  },
};

module.exports = { INTENTS };
