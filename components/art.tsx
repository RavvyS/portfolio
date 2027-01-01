// The pictures inside the project panels.
// To use a new screenshot, put it in the public folder and change its line here.
const phones: Record<string, { src: string; h: number; w?: number; alt: string }> = {
  breath: { src: "/breathback.webp", h: 1857, w: 858, alt: "BreathBack on a phone: lungs with blossoms, 18 of 21 days kept, and a button to calm a craving" },
  paw: { src: "/pethomez-app.webp", h: 1857, w: 858, alt: "The PetHomez app on a phone: Bruno, a dog who is available to adopt, with a Start adoption button" },
  hostel: { src: "/campushostel.webp", h: 764, alt: "CampusHostel on a phone: search by campus, with a photo of a student room" },
  kade: { src: "/menu-kade.webp", h: 980, alt: "Menu කඩේ on a phone: a painted roadside shop with a QR code on the counter" },
}

export function Art({ look }: { look: string }) {
  if (look === "mac")
    return (
      <div className="art laptop">
        <img className="screen" src="/mactimize.webp" width={1416} height={838} alt="The Mactimize app: Let’s check your Mac, with a list of clean-up tools and a Scan button" loading="lazy" />
        <div className="base" />
      </div>
    )
  const shot = phones[look]
  return (
    <div className="art phone">
      <img src={shot.src} width={shot.w ?? 485} height={shot.h} alt={shot.alt} loading="lazy" />
    </div>
  )
}
