import { profile, experience, projects, openSourceContributions, writing } from "../data/content";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Nav() {
  return (
    <nav className="nav" aria-label="Sections">
      <div className="wrap nav-inner">
        <a className="nav-name" href="#about">{profile.name}</a>
        <ul>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#open-source">Open Source</a></li>
          <li><a href="#writing">Writing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export function About() {
  return (
    <section className="block" id="about">
      <div className="wrap">
        <h2>About</h2>
        <div className="block-body">
          <p className="lead">{profile.about[0]}</p>
          {profile.about.slice(1).map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="block" id="experience">
      <div className="wrap">
        <h2>Experience</h2>
        <div className="block-body">
          {experience.map((r) => (
            <article className="role" key={r.role + r.org}>
              <h3>{r.role}</h3>
              <p className="meta">
                {r.org}{r.place ? `, ${r.place}` : ""}. <time>{r.period}</time>
              </p>
              <ul>
                {r.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              {r.stack.length > 0 && <p className="stack">{r.stack.join(", ")}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section className="block" id="projects">
      <div className="wrap">
        <h2>Projects</h2>
        <ul className="rows block-body">
          {projects.map((p) => (
            <li key={p.name}>
              {p.href ? (
                <a className="row-title" href={p.href} {...ext}>{p.name}</a>
              ) : (
                <span className="row-title">{p.name}</span>
              )}
              <p>{p.blurb}</p>
              <p className="stack">{p.stack.join(", ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function OpenSource() {
  return (
    <section className="block" id="open-source">
      <div className="wrap">
        <h2>Open Source</h2>
        <ul className="rows block-body">
          {openSourceContributions.map((contribution) => (
            <li key={contribution.href}>
              <a className="row-title" href={contribution.href} {...ext}>{contribution.title}</a>
              <p>{contribution.blurb}</p>
              <p className="stack">{contribution.project}, merged {contribution.year}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Writing() {
  return (
    <section className="block" id="writing">
      <div className="wrap">
        <h2>Writing</h2>
        {writing.length === 0 ? (
          <p className="empty block-body">Articles and publications will appear here.</p>
        ) : (
          <ul className="rows block-body">
            {writing.map((a) => (
              <li key={a.href}>
                <a className="row-title" href={a.href} {...ext}>{a.title}</a>
                <p className="stack">{a.venue}, {a.date}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function Contact() {
  const { github, linkedin, email, resume } = profile.links;
  return (
    <section className="block" id="contact">
      <div className="wrap">
        <h2>Contact</h2>
        <div className="block-body">
          <p className="contact-line">
            Get in touch about telemetry and observability, or about building something from scratch.
          </p>
          <ul className="links">
            <li><a href={github} {...ext}>GitHub</a></li>
            {linkedin && <li><a href={linkedin} {...ext}>LinkedIn</a></li>}
            {email && <li><a href={`mailto:${email}`}>Email</a></li>}
            <li><a href={resume} download>Download resume</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Built with Vite, React and GSAP.{" "}
          <a href={profile.links.source} {...ext}>View the source</a>.
        </p>
      </div>
    </footer>
  );
}
