import type { DimensionResult } from "@/lib/diagnostic/types";

/** Radar chart SVG. Dimensi tanpa skor digambar di pusat dan ditandai pada tabel. */
export function Radar({ dims, labels }: { dims: DimensionResult[]; labels: Record<string, string> }) {
  const size = 340, c = size / 2, r = 110, n = dims.length;
  const pt = (i: number, pct: number) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return [c + Math.cos(a) * r * (pct / 100), c + Math.sin(a) * r * (pct / 100)] as const;
  };
  const poly = dims.map((d, i) => pt(i, d.score ?? 0).join(",")).join(" ");
  const summary = dims.map((d) => `${labels[d.dimensionId]}: ${d.score ?? "belum lengkap"}`).join("; ");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Radar kesehatan organisasi. ${summary}`} style={{ width: "100%", maxWidth: 420 }}>
      {[25, 50, 75, 100].map((g) => (
        <polygon key={g} points={dims.map((_, i) => pt(i, g).join(",")).join(" ")} fill="none" stroke="#aacfdf" />
      ))}
      {dims.map((_, i) => {
        const [x, y] = pt(i, 100);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="#aacfdf" />;
      })}
      <polygon points={poly} fill="rgba(242,78,36,.18)" stroke="#f24e24" strokeWidth={2} />
      {dims.map((d, i) => {
        const [x, y] = pt(i, 122);
        return (
          <text key={d.dimensionId} x={x} y={y} fontSize={12} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill="#0b2639">
            {labels[d.dimensionId]}
          </text>
        );
      })}
    </svg>
  );
}
