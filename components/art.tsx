// The pictures inside the project panels.
const files = Array.from({ length: 32 }, (_, i) => i)
const junk = new Set([2, 5, 11, 12, 17, 22, 24, 31])

export function Art({ look }: { look: string }) {
  if (look === "mac")
    return (
      <div className="art laptop" aria-hidden="true">
        <div className="screen">
          {files.map((i) => (
            <i key={i} className={junk.has(i) ? "junk" : undefined} />
          ))}
        </div>
        <div className="base" />
      </div>
    )
  if (look === "breath")
    return (
      <div className="art lungs" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    )
  if (look === "paw")
    return (
      <svg className="art pawprint" viewBox="0 0 400 360" aria-hidden="true">
        <defs>
          <radialGradient id="pad" cx="38%" cy="25%" r="85%">
            <stop offset="0" stopColor="#ff9d6b" />
            <stop offset="0.55" stopColor="#f0592b" />
            <stop offset="1" stopColor="#a82f0c" />
          </radialGradient>
        </defs>
        <g fill="url(#pad)">
          <ellipse cx="62" cy="158" rx="38" ry="53" transform="rotate(-24 62 158)" />
          <ellipse cx="146" cy="76" rx="42" ry="60" transform="rotate(-8 146 76)" />
          <ellipse cx="254" cy="76" rx="42" ry="60" transform="rotate(8 254 76)" />
          <ellipse cx="338" cy="158" rx="38" ry="53" transform="rotate(24 338 158)" />
          <path d="M200 162c48 0 74 42 98 78 27 40 14 92-34 98-26 3-42-10-64-10s-38 13-64 10c-48-6-61-58-34-98 24-36 50-78 98-78Z" />
        </g>
      </svg>
    )
  const shot = look === "hostel" ? { src: "/campushostel.webp", h: 764, alt: "CampusHostel on a phone: search by campus, with a photo of a student room" } : { src: "/menu-kade.webp", h: 980, alt: "Menu කඩේ on a phone: a painted roadside shop with a QR code on the counter" }
  return (
    <div className="art phone">
      <img src={shot.src} width={485} height={shot.h} alt={shot.alt} loading="lazy" />
    </div>
  )
}
