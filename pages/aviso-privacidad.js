import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SECCIONES = [
  {
    titulo: "1. Identidad y domicilio del responsable",
    contenido: "Grupo Inmobiliario Nachón Torres S.A. de C.V. (en adelante, “Emporio”), con domicilio en Quinto Retorno de Osa Menor 2A, Col. Reserva Territorial Atlixcáyotl, San Andrés Cholula, Puebla, C.P. 72820, es responsable del tratamiento de los datos personales recabados a través de sus sitios, formularios, canales de contacto y servicios inmobiliarios."
  },
  {
    titulo: "2. Datos que podemos recabar",
    contenido: "Según la solicitud o servicio, Emporio puede recabar:\n\n• Datos de identificación y contacto, como nombre, teléfono, WhatsApp y correo electrónico.\n• Información relacionada con el inmueble y la operación solicitada, como tipo de propiedad, ubicación, intención de compra, venta, renta o administración, situación comercial y precio actual o esperado.\n• Información necesaria para formalizar una relación inmobiliaria, contractual, jurídica, fiscal o de cobranza cuando el servicio avance a esas etapas.\n• Información técnica y de navegación limitada: página de origen, ruta consultada, fuente, medio y campaña publicitaria, fecha de interacción e identificadores seudónimos generados por el sitio.\n\nEmporio no solicita datos personales sensibles mediante los formularios comerciales iniciales. Se recomienda no incluir información sensible, documentos oficiales, contraseñas ni datos bancarios en los campos de texto libre."
  },
  {
    titulo: "3. Identificadores y atribución comercial",
    contenido: "Para relacionar una solicitud con su origen comercial, el sitio puede generar:\n\n• Un attribution_id, que permite conservar dentro de una misma pestaña la primera y última interacción de una visita.\n• Un lead_id, diferente para cada envío de formulario o clic identificado hacia WhatsApp.\n\nEstos identificadores no contienen por sí mismos nombre, correo, teléfono ni el texto escrito por la persona usuaria. Pueden asociarse internamente con una solicitud cuando esta se envía, por lo que se tratan como identificadores seudónimos y no como datos irreversiblemente anónimos.\n\nLa atribución de navegación se guarda en sessionStorage, no en almacenamiento permanente, y tiene una vigencia máxima de 24 horas desde su creación. También puede eliminarse antes cuando la persona cierra la pestaña o cuando el navegador borra o bloquea el almacenamiento de sesión."
  },
  {
    titulo: "4. Finalidades primarias",
    contenido: "Los datos personales serán utilizados para atender y dar seguimiento a solicitudes de información, compra, venta, arrendamiento, administración de inmuebles y Opiniones de Valor; contactar a los interesados; coordinar visitas y propuestas; y, cuando corresponda, integrar expedientes, formalizar contratos y cumplir las obligaciones derivadas de los servicios contratados.\n\nAsimismo, Emporio podrá registrar información técnica y seudónima para identificar el origen comercial de las solicitudes, prevenir duplicidades, mantener la seguridad de sus sistemas, evaluar la efectividad de sus canales de captación y mejorar la atención comercial.\n\nLa información utilizada para analítica se limitará a los datos necesarios para dichas finalidades."
  },
  {
    titulo: "5. Finalidades secundarias",
    contenido: "En esta fase, Emporio no utilizará los datos recabados mediante estos formularios para campañas promocionales independientes de la solicitud original.\n\nSi posteriormente Emporio decide utilizar los datos para enviar comunicaciones promocionales sobre propiedades, servicios inmobiliarios, novedades u oportunidades comerciales, implementará previamente el mecanismo de consentimiento u oposición que legalmente corresponda y actualizará este aviso cuando resulte necesario."
  },
  {
    titulo: "6. Consentimiento",
    contenido: "Emporio pondrá a disposición de las personas titulares el aviso de privacidad antes de recabar sus datos personales.\n\nPara consultas comerciales ordinarias que requieran datos de identificación y contacto podrá aplicarse el consentimiento tácito en los supuestos permitidos por la legislación.\n\nCuando se soliciten datos personales de carácter financiero o patrimonial que requieran consentimiento expreso, Emporio habilitará un mecanismo electrónico que permita manifestar inequívocamente la voluntad de la persona titular, salvo las excepciones legales aplicables.\n\nLos datos personales sensibles, cuando excepcionalmente resulte indispensable recabarlos, se sujetarán a los requisitos específicos de consentimiento y protección previstos por la legislación."
  },
  {
    titulo: "7. Encargados, servicios tecnológicos y transferencias",
    contenido: "Emporio puede utilizar proveedores de alojamiento, correo transaccional, analítica, seguridad y gestión de comunicaciones que traten información por cuenta de Emporio conforme a instrucciones y medidas de protección aplicables. Entre las categorías actuales se encuentran alojamiento web, envío de correos y analítica digital.\n\nNo se enviarán nombres, correos, teléfonos ni mensajes libres a Google Analytics. La integración comercial con Respond.io permanecerá desactivada mientras no exista autorización específica, configuración documentada y actualización operativa de este aviso.\n\nLas transferencias a notarios, instituciones financieras, asesores jurídicos, autoridades u otros terceros sólo se realizarán cuando sean necesarias para el servicio solicitado, exista una relación jurídica o resulte aplicable otra base prevista por la legislación."
  },
  {
    titulo: "8. Conservación y eliminación",
    contenido: "Los identificadores temporales de atribución almacenados en el navegador tendrán una vigencia máxima de 24 horas, sin perjuicio de que los registros de solicitudes recibidas puedan conservarse durante el plazo aplicable.\n\nLos datos de prospectos que no formalicen una relación contractual serán conservados durante un plazo máximo de 12 meses contado desde su última interacción comercial relevante, salvo que exista una obligación legal, una solicitud vigente u otra excepción legal aplicable que justifique un periodo distinto. Este plazo deberá aplicarse conforme a la política interna de conservación y eliminación de datos de Emporio.\n\nLos expedientes relacionados con contratos, operaciones inmobiliarias, administración, obligaciones fiscales, prevención de operaciones ilícitas, reclamaciones y procedimientos legales se conservarán conforme a los plazos específicos establecidos en las disposiciones aplicables.\n\nUna vez agotadas las finalidades y los periodos de conservación correspondientes, los datos serán sometidos a los procesos de bloqueo, cancelación o supresión que legalmente procedan."
  },
  {
    titulo: "9. Derechos ARCO, revocación y limitación",
    contenido: "La persona titular podrá ejercer sus derechos de Acceso, Rectificación, Cancelación y Oposición (ARCO), así como solicitar la revocación de su consentimiento o la limitación del uso o divulgación de sus datos personales, mediante correo electrónico dirigido a administracion@emporioinmobiliario.com.mx.\n\nLa solicitud deberá identificar a la persona titular, señalar un medio para recibir notificaciones, acreditar su identidad o representación, describir el derecho que desea ejercer y proporcionar la información necesaria para localizar los datos correspondientes.\n\nEmporio comunicará su determinación dentro de un plazo máximo de 20 días hábiles contados desde la recepción de la solicitud. Cuando resulte procedente, hará efectivo el derecho dentro de los 15 días hábiles siguientes a la comunicación de la respuesta. Estos plazos podrán ampliarse una sola vez por un periodo igual cuando las circunstancias lo justifiquen.\n\nLa revocación del consentimiento y la limitación del uso de datos se tramitarán a través del mismo canal, conforme a los requisitos legales aplicables y sin efectos retroactivos.\n\nEl ejercicio de derechos ARCO será gratuito, salvo los costos de reproducción o envío legalmente permitidos."
  },
  {
    titulo: "10. Seguridad",
    contenido: "Emporio aplicará medidas administrativas, técnicas y físicas razonables para proteger los datos contra pérdida, alteración, acceso o uso no autorizado. Los identificadores técnicos no sustituyen los controles de acceso ni deben utilizarse como credenciales de autenticación."
  },
  {
    titulo: "11. Cambios al aviso",
    contenido: "Los cambios sustanciales se comunicarán mediante la publicación de la versión actualizada en el sitio. La fecha de la última actualización deberá mostrarse al inicio o al final del aviso."
  },
  {
    titulo: "12. Contacto",
    contenido: "Para dudas sobre privacidad o tratamiento de datos: administracion@emporioinmobiliario.com.mx y 222 257 3237."
  },
];

export default function AvisoPrivacidad() {
  return (
    <>
      <Head>
        <title>Aviso de Privacidad — Emporio Inmobiliario Puebla</title>
        <meta name="description" content="Aviso de privacidad de Grupo Inmobiliario Nachón Torres S.A. de C.V. Conoce cómo tratamos tus datos personales conforme a la legislación mexicana." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://www.emporioinmobiliario.com.mx/aviso-privacidad" />
      </Head>
    <div style={{ fontFamily: "'Montserrat', sans-serif", background: "#fff" }}>
      <div style={{ background: "#1a1a2e" }}><Navbar transparent={false} /></div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "80px 32px" }}>
        <p style={{ fontSize: 12, color: "#C8102E", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 16px" }}>Legal</p>
        <h1 style={{ fontSize: 44, fontWeight: 900, color: "#1a1a2e", margin: "0 0 16px" }}>Aviso de privacidad</h1>
        <p style={{ fontSize: 15, color: "#9ca3af", margin: "0 0 60px" }}>Grupo Inmobiliario Nachón Torres S.A. de C.V. · Última actualización: 26/11/2026</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {SECCIONES.map((s, i) => (
            <div key={i} style={{ borderTop: "1px solid #f3f4f6", padding: "32px 0" }}>
              <h2 style={{ fontSize: 16, fontWeight: 800, color: "#1a1a2e", margin: "0 0 16px" }}>{s.titulo}</h2>
              <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.9, margin: 0, whiteSpace: "pre-line" }}>{s.contenido}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
    </>
  );
}
