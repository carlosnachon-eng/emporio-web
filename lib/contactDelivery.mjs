const DEFAULT_RECIPIENT = "ventas@emporioinmobiliario.mx";
const RESEND_DELIVERY_TEST_RECIPIENT = "delivered@resend.dev";

export function resolveContactDelivery(env = {}) {
  const qaEnabled = String(env.CONTACT_QA_DELIVERY_ENABLED || "").toLowerCase() === "true";
  const candidate = String(env.CONTACT_QA_DELIVERY_RECIPIENT || "").trim().toLowerCase();
  const isProduction = String(env.VERCEL_ENV || "").toLowerCase() === "production";
  const isQa = qaEnabled && !isProduction && candidate === RESEND_DELIVERY_TEST_RECIPIENT;

  return Object.freeze({
    recipients: [isQa ? RESEND_DELIVERY_TEST_RECIPIENT : DEFAULT_RECIPIENT],
    isQa,
    subjectPrefix: isQa ? "[QA PRUEBA CONTROLADA] " : "",
  });
}

export { DEFAULT_RECIPIENT, RESEND_DELIVERY_TEST_RECIPIENT };
