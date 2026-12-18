// Shared layout for generated Open Graph images (1200×630).

export function OgCard({
  eyebrow,
  title,
  subtitle,
  chips,
}: {
  eyebrow: string
  title: string
  subtitle: string
  chips: string[]
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#000",
        color: "#fff",
        padding: "72px 80px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 48, height: 4, background: "#f97316", borderRadius: 2 }} />
        <div style={{ fontSize: 26, color: "#9ca3af", letterSpacing: 4, textTransform: "uppercase" }}>
          {eyebrow}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: title.length > 24 ? 72 : 88, fontWeight: 800, lineHeight: 1.05 }}>
          {title}
        </div>
        <div style={{ fontSize: 34, color: "#d1d5db", lineHeight: 1.3, maxWidth: 1000 }}>
          {subtitle}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 12 }}>
          {chips.slice(0, 5).map((c) => (
            <div
              key={c}
              style={{
                fontSize: 22,
                color: "#e5e7eb",
                border: "1px solid #374151",
                borderRadius: 10,
                padding: "8px 16px",
              }}
            >
              {c}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 24, color: "#f97316" }}>mathews-mwangi.com</div>
      </div>
    </div>
  )
}
