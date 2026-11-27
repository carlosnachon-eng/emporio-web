import Link from "next/link";
import { useRouter } from "next/router";
import { isCommercialAttributionPath } from "../lib/commercialPrivacy";

export default function CommercialPrivacyNote() {
  const router = useRouter();
  if (!router.isReady || !isCommercialAttributionPath(router.asPath)) return null;

  return (
    <aside className="privacy-note" aria-label="Información sobre atribución comercial">
      Con tu autorización, esta página puede usar identificadores seudónimos de sesión durante un máximo de 24 horas para relacionar una solicitud con su origen. Al abrir WhatsApp puede añadirse una referencia técnica sin tu nombre, teléfono ni mensaje. <Link href="/aviso-privacidad">Más información</Link>.
      <style jsx>{`
        .privacy-note { max-width: 980px; margin: 18px auto 64px; padding: 0 24px; color: #6b7280; font: 400 11px/1.6 var(--font-montserrat), sans-serif; text-align: center; }
        .privacy-note :global(a) { color: #7f1d1d; font-weight: 700; }
      `}</style>
    </aside>
  );
}
