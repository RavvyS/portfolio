import { Art } from "@/components/art"
import { CopyEmail } from "@/components/copy-email"
import { Gallery } from "@/components/gallery"
import { help, me, moreSolo, moreTogether, notes, research, solo, together, work, type Project } from "@/lib/content"

const out = { target: "_blank", rel: "noopener noreferrer" }

function Links({ p }: { p: Project }) {
  if (!p.live && !p.code) return null
  return (
    <p className="links">
      {p.live && <a href={p.live} {...out} aria-label={`Open ${p.name}`}>Open the site</a>}
      {p.code && <a href={p.code} {...out} aria-label={`See the code for ${p.name}`}>See the code</a>}
    </p>
  )
}

function More({ items }: { items: { name: string; url?: string }[] }) {
  return (
    <ul className="more wrap">
      <li>Also</li>
      {items.map((m) => (
        <li key={m.name}>{m.url ? <a href={m.url} {...out}>{m.name}</a> : m.name}</li>
      ))}
    </ul>
  )
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#made">Skip to my work</a>
      <header className="top">
        <div className="wrap">
          <a className="name" href="#home">Ravindu</a>
          <nav aria-label="Main">
            <a href="#made">Things I made</a>
            <a href="#research">Research</a>
            <a href="#work">Work</a>
            <a href="#notes">Notes</a>
            <a href="#hi">Say hi</a>
          </nav>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="wrap">
            <h1>I make messy things make sense.</h1>
            <p>
              Hi, I’m Ravindu. I build apps, websites, and the quiet bits behind them that keep data tidy. Right now
              I’m an Associate Software Engineer at Team Collaboro.
            </p>
            <div className="actions">
              <a className="button" href="#made">See what I made</a>
              <a className="quiet" href={me.cv} {...out}>Read my CV</a>
            </div>
          </div>
          <div className="photo">
            <img src={me.photo} width={1200} height={1600} alt={me.name} />
          </div>
        </section>

        <section id="made" className="made">
          <div className="wrap">
            <h2>Made on my own</h2>
          </div>
          <div className="panels">
            {solo.map((p) => (
              <article key={p.name} className={`panel ${p.look}`}>
                <div className="say">
                  <p className="which">{p.name}</p>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  {p.tools && <p className="tools">{p.tools}</p>}
                  <Links p={p} />
                </div>
                <Art look={p.look} />
              </article>
            ))}
          </div>
          <More items={moreSolo} />
        </section>

        <section className="together">
          <div className="wrap">
            <h2>Collaborations</h2>
          </div>
          <Gallery label="Collaborations">
            {together.map((p) => (
              <li key={p.name} className={p.look}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div>
                  <p><strong>{p.name}</strong>, {p.team?.toLowerCase()}</p>
                  <p className="tools">{p.tools}</p>
                  <Links p={p} />
                </div>
              </li>
            ))}
          </Gallery>
          <More items={moreTogether} />
        </section>

        <section id="research" className="research">
          <div className="wrap">
            <h2>{research.title}</h2>
            <p className="big">
              {`${research.text} ${research.part}`.split(" ").map((word, i) => (
                <span key={i}>{word} </span>
              ))}
            </p>
            <figure className="proof">
            <picture>
              <source media="(max-width: 820px)" srcSet="/land-lease-phone.webp" width={724} height={1110} />
              <img src="/land-lease.webp" width={2360} height={1472} alt="The research prototype: with an income of LKR 100,000 and debt of LKR 15,000 a month, a LKR 30,000 lease payment fits within the limit" loading="lazy" />
            </picture>
            <figcaption>{research.caption}</figcaption>
          </figure>
          <h3>In collaboration with</h3>
            <ul>
              {research.partners.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="help">
          <div className="wrap">
            <h2>What I can do for you</h2>
            <div className="three">
              {help.map((h) => (
                <div key={h.title}>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                  <p className="tools">{h.tools}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="work">
          <div className="wrap">
            <h2>Where I’ve been</h2>
            <ul>
              {work.map((w) => (
                <li key={w.place}>
                  <div>
                    <h3>{w.place}</h3>
                    <p>{w.title}</p>
                    <p className="tools">{w.when}</p>
                  </div>
                  <div>
                    <p>{w.text}</p>
                    {w.tools && <p className="tools">{w.tools}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="notes" className="notes">
          <div className="wrap">
            <h2>I break things, then write it down</h2>
            <p>
              I like taking things apart to see why they stopped working. When I figure it out, I write a note so the
              next person has an easier day.
            </p>
            <ul>
              {notes.map((n) => (
                <li key={n.url}>
                  <a href={n.url} {...out}>
                    <strong>{n.title}</strong>
                    <span>{n.text}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p><a className="quiet" href={me.medium} {...out}>All my notes on Medium</a></p>
          </div>
        </section>

        <section id="hi" className="hi">
          <div className="wrap">
            <h2>Got something messy?</h2>
            <p>Tell me about it. I’m open to new roles and to building something good together.</p>
            <a className="email" href={`mailto:${me.email}`}>{me.email}</a>
            <div className="actions">
              <CopyEmail email={me.email} />
              <a className="quiet" href={me.linkedin} {...out}>LinkedIn</a>
              <a className="quiet" href={me.github} {...out}>GitHub</a>
              <a className="quiet" href={me.medium} {...out}>Medium</a>
            </div>
          </div>
        </section>
        <footer className="wrap">© {new Date().getFullYear()} {me.name}. Made in Kelaniya, Sri Lanka.</footer>
      </main>
    </>
  )
}
