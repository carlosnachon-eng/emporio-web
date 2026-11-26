import Link from "next/link";

export default function FormPrivacyNotice({
  explicit = false,
  checked = false,
  onChange,
  name = "consentimiento",
}) {
  if (explicit) {
    return (
      <label style={{ display: "flex", gap: 10, alignItems: "flex-start", color: "#4b5563", fontSize: 12, lineHeight: 1.55, margin: "4px 0 18px" }}>
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          required
          style={{ marginTop: 3, flex: "0 0 auto" }}
        />
        <span>Acepto ser contactado y el tratamiento de los datos de esta solicitud conforme al <Link href="/aviso-privacidad">aviso de privacidad</Link>.</span>
      </label>
    );
  }

  return (
    <p style={{ color: "#6b7280", fontSize: 11, lineHeight: 1.55, margin: "0 0 14px" }}>
      Al enviar el formulario, autorizas que usemos tus datos para atender y dar seguimiento a esta solicitud conforme al{" "}
      <Link href="/aviso-privacidad">aviso de privacidad</Link>.
    </p>
  );
}
