import { Art } from "@/components/art"
import { CopyEmail } from "@/components/copy-email"
import { Glyph } from "@/components/glyph"
import { Hero } from "@/components/hero"
import { help, me, moreSolo, moreTogether, notes, research, solo, together, work, type Project } from "@/lib/content"

const [now, ...before] = work

function Facts({ p }: { p: Project }) {
  return (
    <div className="facts">
      <p>
        <strong>{p.name}</strong>
        <br />
        {p.tools}
        {p.team && (
          <>
            <br />
            {p.team}
          </>
        )}
      </p>
      {(p.live || p.code) && (
        <p className="links">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name}`}>Open the site</a>
          )}
          {p.code && (
            <a href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`See the code for ${p.name}`}>See the code</a>
          )}
        </p>
      )}
    </div>
  )
}

function Shown({ items }: { items: Project[] }) {
  return (
    <ul className="shown">
      {items.map((p) => (
        <li key={p.name} className={p.glyph}>
          <div className="what">
            <Glyph name={p.glyph} />
            <h4>{p.title}</h4>
            <p>{p.text}</p>
            <Facts p={p} />
          </div>
          <div className="tile">
            <Art name={p.glyph} />
          </div>
        </li>
      ))}
    </ul>
  )
}

function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul className="projects">
      {items.map((p) => (
        <li key={p.name}>
          <Glyph name={p.glyph} />
          <div className="what">
            <h4>{p.title}</h4>
            <p>{p.text}</p>
          </div>
          <Facts p={p} />
        </li>
      ))}
    </ul>
  )
}

function More({ items }: { items: { name: string; url?: string }[] }) {
  return (
    <div className="more">
      <p>Also</p>
      <ul>
        {items.map((m) => (
          <li key={m.name}>
            {m.url ? <a href={m.url} target="_blank" rel="noopener noreferrer">{m.name}</a> : m.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#made">Skip to my work</a>
      <header className="top">
        <div className="wrap">
          <a className="name" href="#home">{me.name}</a>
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
        <Hero>
          <h1>I make messy things make sense.</h1>
          <p>
            Hi, I’m Ravindu. I build apps, websites, and the quiet bits behind them that keep data tidy. Right now
            I’m an Associate Software Engineer at Team Collaboro.
          </p>
          <div className="actions">
            <a className="button" href="#made">See what I made</a>
            <a className="quiet" href={me.cv} target="_blank" rel="noopener noreferrer">Read my CV</a>
          </div>
        </Hero>

        <section id="made" className="made">
          <div className="wrap">
            <h2>Things I made</h2>
            <h3 className="group">On my own</h3>
            <Shown items={solo} />
            <More items={moreSolo} />
            <h3 className="group">Collaborations</h3>
            <ProjectList items={together} />
            <More items={moreTogether} />
            <a className="quiet all" href={me.github} target="_blank" rel="noopener noreferrer">See everything on GitHub</a>
          </div>
        </section>

        <section id="research" className="research">
          <div className="wrap research-grid">
            <Glyph name="pin" />
            <div>
              <h2>{research.title}</h2>
              <p>{research.text}</p>
              <p>{research.part}</p>
              <h3>In collaboration with</h3>
              <ul>
                {research.partners.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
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
            <div className="now">
              <div>
                <h3>{now.place}</h3>
                <p className="role">{now.title}</p>
                <p>{now.when}</p>
              </div>
              <div>
                <p>{now.text}</p>
                <p className="tools">{now.tools}</p>
              </div>
            </div>
            <ul className="before">
              {before.map((w) => (
                <li key={w.place}>
                  <h3>{w.place}</h3>
                  <p className="role">{w.title}</p>
                  <p>{w.when}</p>
                  <p className="did">{w.text}</p>
                  {w.tools && <p className="tools">{w.tools}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="notes" className="notes">
          <div className="wrap notes-grid">
            <div>
              <h2>I break things, then write it down</h2>
              <p>
                I like taking things apart to see why they stopped working. When I figure it out, I write a note so the
                next person has an easier day.
              </p>
              <p><a href={me.medium} target="_blank" rel="noopener noreferrer">All my notes on Medium</a></p>
              <img src={me.photo} alt="Ravindu Hemachandra" loading="lazy" />
            </div>
            <ul>
              {notes.map((n) => (
                <li key={n.url}>
                  <a href={n.url} target="_blank" rel="noopener noreferrer">
                    <strong>{n.title}</strong>
                    <span>{n.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="hi" className="hi">
          <div className="wrap">
            <h2>Got something messy?</h2>
            <p>
              Tell me about it. I’m open to new roles and to building something good together.
            </p>
            <a className="email" href={`mailto:${me.email}`}>{me.email}</a>
            <div className="actions">
              <CopyEmail email={me.email} />
              <a className="quiet" href={me.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="quiet" href={me.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="quiet" href={me.medium} target="_blank" rel="noopener noreferrer">Medium</a>
            </div>
            <footer>© {new Date().getFullYear()} {me.name}. Made in Kelaniya, Sri Lanka.</footer>
          </div>
        </section>
      </main>
    </>
  )
}
