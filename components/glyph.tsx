import { cells, type GlyphName } from "@/lib/glyphs"

export function Glyph({ name }: { name: GlyphName }) {
  const { w, h, dots } = cells(name)
  return (
    <svg className="glyph" viewBox={`${(w - 15) / 2} ${(h - 13) / 2} 15 13`} aria-hidden="true">
      {dots.map((d) => (
        <circle key={`${d.x}-${d.y}`} cx={d.x + 0.5} cy={d.y + 0.5} r={0.4} className={d.red ? "red" : undefined} />
      ))}
    </svg>
  )
}
