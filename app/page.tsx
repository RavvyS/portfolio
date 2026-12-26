import { CopyEmail } from "@/components/copy-email"
import { Glyph } from "@/components/glyph"
import { Hero } from "@/components/hero"
import { help, me, moreProjects, notes, projects, work } from "@/lib/content"

export default function Home() {
  return (
    <>
      <a className="skip" href="#made">Skip to my work</a>
      <header className="top">
        <div className="wrap">
          <a className="name" href="#home">{me.name}</a>
          <nav aria-label="Main">
            <a href="#made">Things I made</a>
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
            <ul>
              {projects.map((p) => (
                <li key={p.name}>
                  <Glyph name={p.glyph} />
                  <div className="what">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                  <div className="facts">
                    <p>
                      <strong>{p.name}</strong>
                      <br />
                      {p.tools}
                    </p>
                    <p className="links">
                      <a href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`See the code for ${p.name}`}>See the code</a>
                      {p.story && (
                        <a href={p.story} target="_blank" rel="noopener noreferrer" aria-label={`Read the story of ${p.name}`}>Read the story</a>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <h3 className="also">Also made by me</h3>
            <p className="more">
              {moreProjects.map((m) => (
                <a key={m.name} href={m.url} target="_blank" rel="noopener noreferrer">{m.name}</a>
              ))}
              <a href={me.github} target="_blank" rel="noopener noreferrer">Everything on GitHub</a>
            </p>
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
                  <p className="when">{w.when}</p>
                  <div>
                    <h3>{w.title}</h3>
                    <p className="place">{w.place}</p>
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
