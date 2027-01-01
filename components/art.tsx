import { blur } from "@/lib/blur"

// The pictures inside the project panels.
// To use a new screenshot, put it in the public folder (phones 400 wide, laptop 1200 wide) and change its line here.
const phones: Record<string, { src: string; h: number; alt: string }> = {
  lungs: { src: "/breathback.webp", h: 866, alt: "BreathBack on a phone: lungs with blossoms, 18 of 21 days kept, and a button to calm a craving" },
  paw: { src: "/pethomez-app.webp", h: 866, alt: "The PetHomez app on a phone: Bruno, a dog who is available to adopt, with a Start adoption button" },
  room: { src: "/campushostel.webp", h: 630, alt: "CampusHostel on a phone: search by campus, with a photo of a student room" },
  bowl: { src: "/menu-kade.webp", h: 808, alt: "Menu කඩේ on a phone: a painted roadside shop with a QR code on the counter" },
}

export function Art({ name }: { name: string }) {
  if (name === "mac")
    return (
      <div className="art laptop">
        <img className="screen" src="/mactimize.webp" width={1200} height={710} alt="The Mactimize app: Let’s check your Mac, with a list of clean-up tools and a Scan button" decoding="async" style={{ backgroundImage: blur.mac }} />
        <div className="base" />
      </div>
    )
  const shot = phones[name]
  return (
    <div className="art phone">
      <img src={shot.src} width={400} height={shot.h} alt={shot.alt} decoding="async" style={{ backgroundImage: blur[name] }} />
    </div>
  )
}
