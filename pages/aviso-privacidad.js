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
    contenido: "De acuerdo con el servicio solicitado, Emporio podrá recabar:\n• Identificación y contacto: nombre, domicilio, teléfono, correo, identificación oficial y, cuando corresponda, RFC y CURP.\n• Información inmobiliaria, contractual, fiscal y de operaciones de compra, venta, renta y administración.\n• Para la evaluación de arrendamientos y Emporio Blindaje Legal: ocupación, actividad profesional, información laboral, comprobantes de ingresos, datos bancarios y estados de cuenta necesarios para acreditar capacidad de pago, referencias proporcionadas por la persona solicitante, historial de arrendamiento y cumplimiento, documentación de la persona obligada solidaria cuando participe, y elementos pertinentes para verificar identidad y autenticidad del expediente.\n• Información sobre procedimientos o antecedentes jurídicos relacionados con obligaciones contractuales, cuando sea pertinente, obtenida lícitamente y con verificación de identidad para evitar confusiones entre personas.\n• Información técnica y de navegación limitada: página de origen, ruta, fuente, medio, campaña, fecha e identificadores seudónimos del sitio.\nLos formularios comerciales iniciales no están destinados a recabar datos personales sensibles, documentos oficiales ni datos bancarios. No incluya estos documentos en campos de texto libre. Los expedientes de investigación deberán entregarse exclusivamente por los canales habilitados para tal fin. Emporio no realizará investigaciones indiscriminadas ni solicitará datos innecesarios para evaluar el arrendamiento."
  },
  {
    titulo: "3. Identificadores y atribución comercial",
    contenido: "Para relacionar una solicitud con su origen comercial, el sitio puede generar:\n\n• Un attribution_id, que permite conservar dentro de una misma pestaña la primera y última interacción de una visita.\n• Un lead_id, diferente para cada envío de formulario o clic identificado hacia WhatsApp.\n\nEstos identificadores no contienen por sí mismos nombre, correo, teléfono ni el texto escrito por la persona usuaria. Pueden asociarse internamente con una solicitud cuando esta se envía, por lo que se tratan como identificadores seudónimos y no como datos irreversiblemente anónimos.\n\nLa atribución de navegación se guarda en sessionStorage, no en almacenamiento permanente, y tiene una vigencia máxima de 24 horas desde su creación. También puede eliminarse antes cuando la persona cierra la pestaña o cuando el navegador borra o bloquea el almacenamiento de sesión."
  },
  {
    titulo: "4. Finalidades primarias",
    contenido: "Emporio tratará los datos para atender solicitudes de compra, venta, arrendamiento, administración de inmuebles y condominios y Opiniones de Valor; contactar a las personas interesadas; coordinar visitas, propuestas y negociaciones; integrar expedientes; celebrar, administrar y cumplir contratos; gestionar pagos, facturación, cobranza, trámites jurídicos y obligaciones legales.\nAsimismo, podrá registrar información técnica y seudónima para identificar el origen comercial de solicitudes, prevenir duplicidades, proteger sus sistemas y evaluar la efectividad de los canales de atención.\nCuando la persona solicite una investigación para arrendamiento o Emporio Blindaje Legal, se aplicarán adicionalmente las finalidades primarias específicas de la sección siguiente. El tratamiento se limitará a información adecuada y necesaria para cada finalidad."
  },
  {
    titulo: "5. Evaluación de arrendatarios y Emporio Blindaje Legal",
    contenido: "En el marco de Emporio Blindaje Legal, Emporio tratará los datos de personas candidatas a arrendatarias y, cuando corresponda, coarrendatarias u obligadas solidarias, para:\n• Identificar a la persona solicitante, validar documentación y verificar congruencia de la información proporcionada.\n• Analizar capacidad de pago y solvencia mediante documentación financiera, laboral y patrimonial pertinente, con el consentimiento que legalmente corresponda.\n• Contactar referencias aportadas por la persona solicitante y verificar antecedentes de arrendamiento y cumplimiento contractual; informar a las referencias sobre el tratamiento de sus propios datos cuando corresponda.\n• Consultar fuentes legítimas y pertinentes para verificar antecedentes jurídicos relacionados con el riesgo contractual, evitando conclusiones basadas únicamente en coincidencias de nombre o información no comprobada.\n• Elaborar y comunicar un dictamen de evaluación para decidir sobre la viabilidad del arrendamiento; solicitar aclaraciones o documentación adicional cuando sea necesario.\n• Preparar y formalizar contratos, la póliza de respaldo jurídico y su administración; atender incumplimientos, cobranza extrajudicial y, cuando proceda, reclamaciones y defensa jurídica.\nLa evaluación no implica aprobación automática ni autoriza consultar indiscriminadamente antecedentes penales, datos sensibles o información crediticia. Una consulta directa ante una sociedad de información crediticia, cuando legalmente proceda, requerirá la autorización específica exigida por su normativa. El aviso de privacidad, por sí solo, no sustituye dichas autorizaciones."
  },
  {
    titulo: "6. Finalidades secundarias",
    contenido: "En esta fase, Emporio no utilizará los datos recabados mediante estos formularios para campañas promocionales independientes de la solicitud original.\n\nSi posteriormente Emporio decide utilizar los datos para enviar comunicaciones promocionales sobre propiedades, servicios inmobiliarios, novedades u oportunidades comerciales, implementará previamente el mecanismo de consentimiento u oposición que legalmente corresponda y actualizará este aviso cuando resulte necesario."
  },
  {
    titulo: "7. Consentimiento",
    contenido: "Emporio pondrá a disposición el aviso integral y, cuando proceda, su modalidad simplificada antes de recabar datos.\nPara el contacto comercial ordinario puede corresponder consentimiento tácito en los supuestos autorizados por la ley. En las investigaciones de arrendatarios y obligados solidarios, Emporio solicitará consentimiento expreso, mediante un mecanismo verificable, para el tratamiento de datos financieros y patrimoniales, salvo excepción legal aplicable. El simple acceso a este aviso no constituye por sí mismo esa autorización.\nSi excepcionalmente se requirieran datos personales sensibles, antes de tratarlos se evaluará su estricta necesidad y se obtendrá consentimiento expreso y por escrito, salvo excepción legal.\nCuando una consulta ante una sociedad de información crediticia u otra actividad requiera autorización especial, ésta se recabará mediante instrumento separado, previo y específico. La negativa a proporcionar información necesaria para evaluar el arrendamiento puede impedir que se concluya la investigación, sin afectar el derecho de la persona titular a decidir sobre autorizaciones no indispensables."
  },
  {
    titulo: "8. Encargados, servicios tecnológicos y transferencias",
    contenido: "Emporio podrá utilizar prestadores de servicios que actúen por su cuenta e instrucciones, incluyendo alojamiento, almacenamiento, correo transaccional, seguridad, gestión de comunicaciones y proveedores de apoyo documental o de investigación, sujetos a controles de confidencialidad y protección de datos.\nCuando sea necesario para el servicio solicitado, podrán realizarse transferencias al propietario o arrendador, notarios, instituciones financieras, despachos jurídicos, autoridades y otros destinatarios pertinentes. En Blindaje Legal se procurará comunicar al propietario el dictamen y la información estrictamente necesaria para la decisión contractual, sin entregar de forma indiscriminada estados de cuenta, identificaciones o expedientes completos. Para las transferencias no exceptuadas legalmente, se solicitará previamente la decisión de la persona titular mediante una autorización separada en la solicitud: «Sí acepto la transferencia de mis datos personales a los destinatarios indicados, para las finalidades especificadas» / «No acepto dicha transferencia». La negativa no impedirá las transferencias legalmente exceptuadas y podrá impedir la prestación de alguna parte del servicio cuando la comunicación resulte indispensable y no exista otra base jurídica.\nEl uso de proveedores que traten datos por cuenta de Emporio deberá diferenciarse de las transferencias a responsables independientes.\nNo se enviarán nombres, correos, teléfonos ni mensajes libres a Google Analytics. La conexión directa de los formularios del sitio con Respond.io no está habilitada en la fase web descrita por este aviso; otros canales de mensajería de Emporio podrán utilizar plataformas de gestión conforme a las finalidades y avisos aplicables."
  },
  {
    titulo: "9. Conservación y eliminación",
    contenido: "La atribución temporal en el navegador tiene vigencia máxima de 24 horas, sin perjuicio de los registros de solicitudes recibidas.\nLos datos de prospectos que no formalicen una relación contractual, incluidos expedientes de investigación de arrendamiento no aprobados o no concluidos, se conservarán como regla general hasta 12 meses desde la última interacción relevante, salvo una obligación legal, controversia, solicitud vigente u otra causa jurídicamente justificada que requiera un plazo distinto. La regla debe aplicarse conforme a la política interna de conservación y eliminación.\nLos expedientes de contratos, pólizas, operaciones, administración, obligaciones fiscales, prevención de operaciones ilícitas, reclamaciones y litigios se conservarán conforme a las finalidades y plazos legales correspondientes, evitando periodos indefinidos sin justificación.\nCuando concluyan las finalidades y plazos aplicables, los datos se bloquearán, cancelarán o eliminarán en los términos legales."
  },
  {
    titulo: "10. Derechos ARCO, revocación y limitación",
    contenido: "La persona titular podrá ejercer sus derechos de Acceso, Rectificación, Cancelación y Oposición (ARCO), así como solicitar la revocación de su consentimiento o la limitación del uso o divulgación de sus datos personales, mediante correo electrónico dirigido a administracion@emporioinmobiliario.com.mx.\n\nLa solicitud deberá identificar a la persona titular, señalar un medio para recibir notificaciones, acreditar su identidad o representación, describir el derecho que desea ejercer y proporcionar la información necesaria para localizar los datos correspondientes.\n\nEmporio comunicará su determinación dentro de un plazo máximo de 20 días hábiles contados desde la recepción de la solicitud. Cuando resulte procedente, hará efectivo el derecho dentro de los 15 días hábiles siguientes a la comunicación de la respuesta. Estos plazos podrán ampliarse una sola vez por un periodo igual cuando las circunstancias lo justifiquen.\n\nLa revocación del consentimiento y la limitación del uso de datos se tramitarán a través del mismo canal, conforme a los requisitos legales aplicables y sin efectos retroactivos.\n\nEl ejercicio de derechos ARCO será gratuito, salvo los costos de reproducción o envío legalmente permitidos."
  },
  {
    titulo: "11. Seguridad",
    contenido: "Emporio aplicará medidas administrativas, técnicas y físicas razonables para proteger los expedientes contra pérdida, alteración, acceso no autorizado y divulgación indebida, con controles de acceso por función y confidencialidad para quienes intervengan en la investigación.\nLos documentos financieros y de identidad deben recibirse por canales autorizados, no en campos libres de formularios públicos. Los identificadores técnicos no sustituyen la autenticación de usuarios ni los controles de acceso."
  },
  {
    titulo: "12. Cambios al aviso",
    contenido: "Los cambios sustanciales se comunicarán mediante la publicación de la versión actualizada en el sitio. La fecha de la última actualización deberá mostrarse al inicio o al final del aviso."
  },
  {
    titulo: "13. Contacto",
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
        <p style={{ fontSize: 15, color: "#9ca3af", margin: "0 0 60px" }}>Grupo Inmobiliario Nachón Torres S.A. de C.V. · Última actualización: 03/12/2026</p>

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
