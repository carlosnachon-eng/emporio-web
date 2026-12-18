const links = [
  { href: "/departamentos-en-preventa-puebla", label: "Departamentos en preventa en Puebla" },
  { href: "/departamentos-entrega-inmediata-puebla", label: "Departamentos de entrega inmediata en Puebla" },
  { href: "/desarrollos", label: "Todos los desarrollos inmobiliarios" },
];

export default function DevelopmentLinks({ exclude, compact = false }) {
  return (
    <nav aria-label="Comparar desarrollos" style={{ maxWidth: 1100, margin: compact ? "0 0 24px" : "0 auto", padding: compact ? 0 : "28px 24px", display: "flex", flexWrap: "wrap", gap: 12 }}>
      {links.filter(link => link.href !== exclude).map(link => (
        <a key={link.href} href={link.href} style={{ display: "inline-block", border: "1px solid #e5e7eb", borderRadius: 9, padding: "12px 16px", color: "#99112a", background: "#fff", fontSize: 14, fontWeight: 700, textDecoration: "none", lineHeight: 1.4 }}>{link.label} →</a>
      ))}
    </nav>
  );
}
