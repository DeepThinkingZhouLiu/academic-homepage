import { useEffect } from "react";
import { siteContent } from "./siteContent";

function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handlePointerMove = (event: PointerEvent) => {
      if (reduceMotion) {
        return;
      }

      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.18 }
    );

    reveals.forEach((element) => observer.observe(element));
    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      observer.disconnect();
    };
  }, []);

  const { profile, links, stats, focusAreas, publications, projects, timeline } = siteContent;

  return (
    <div className="page-shell">
      <div className="page-noise" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />

      <header className="topbar glass-panel">
        <a className="brand" href="#home">
          <span className="brand-mark" />
          <span>{profile.name}</span>
        </a>
        <nav className="nav-links">
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy" data-reveal>
            <span className="status-pill glass-panel">Now working on trustworthy agent systems</span>
            <p className="eyebrow">{profile.affiliation}</p>
            <h1>{profile.title}</h1>
            <p className="hero-text">{profile.subtitle}</p>

            <div className="cta-row">
              <a className="button button-primary" href={links.github} target="_blank" rel="noreferrer">
                View GitHub
              </a>
              <a className="button button-secondary" href={links.scholar} target="_blank" rel="noreferrer">
                Google Scholar
              </a>
            </div>

            <div className="stat-grid">
              {stats.map((item) => (
                <article className="stat-card glass-panel" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual" data-reveal>
            <article className="hero-device glass-panel">
              <div className="device-toolbar">
                <span />
                <span />
                <span />
              </div>
              <div className="device-content">
                <p className="device-label">Profile Snapshot</p>
                <h2>{profile.name}</h2>
                <p>{profile.tagline}</p>
                <div className="detail-list">
                  <div>
                    <span>Base</span>
                    <strong>{profile.location}</strong>
                  </div>
                  <div>
                    <span>Email</span>
                    <strong>{profile.email}</strong>
                  </div>
                  <div>
                    <span>Status</span>
                    <strong>{profile.status}</strong>
                  </div>
                </div>
              </div>
            </article>

            <article className="floating-card glass-panel floating-card-left">
              <p>Current Theme</p>
              <strong>Apple-like academic storytelling</strong>
            </article>
            <article className="floating-card glass-panel floating-card-right">
              <p>Visual Direction</p>
              <strong>Glass, glow, depth, restraint</strong>
            </article>
          </div>
        </section>

        <section className="section" id="research">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Research Focus</p>
            <h2>Built for visitors who scan fast and decide fast.</h2>
          </div>
          <div className="feature-grid">
            {focusAreas.map((item) => (
              <article className="feature-card glass-panel" data-reveal key={item.title}>
                <div className="card-index" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="publications">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Selected Work</p>
            <h2>Your best work should feel curated, not dumped.</h2>
          </div>
          <div className="publication-list">
            {publications.map((paper) => (
              <a
                className="publication-card glass-panel"
                data-reveal
                href={paper.href}
                key={paper.title}
                target="_blank"
                rel="noreferrer"
              >
                <div className="publication-topline">
                  <span>{paper.venue}</span>
                  <span className="arrow-link">Read</span>
                </div>
                <h3>{paper.title}</h3>
                <p>{paper.summary}</p>
                <div className="tag-row">
                  {paper.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="section split-section" id="projects">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Projects</p>
            <h2>Show systems, not only PDFs.</h2>
          </div>

          <div className="split-grid">
            <div className="project-list">
              {projects.map((project) => (
                <a
                  className="project-card glass-panel"
                  data-reveal
                  href={project.href}
                  key={project.name}
                  target="_blank"
                  rel="noreferrer"
                >
                  <p className="project-label">Featured Project</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <strong>{project.outcome}</strong>
                </a>
              ))}
            </div>

            <article className="timeline-card glass-panel" data-reveal>
              <p className="project-label">Timeline</p>
              <div className="timeline-list">
                {timeline.map((item) => (
                  <div className="timeline-item" key={item.period}>
                    <span>{item.period}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <article className="contact-card glass-panel" data-reveal>
            <p className="eyebrow">Contact</p>
            <h2>Want to collaborate, supervise, or hire?</h2>
            <p>
              Use this section for your strongest conversion path. For an academic homepage, that is
              usually email, CV, Scholar, and GitHub.
            </p>
            <div className="cta-row">
              <a className="button button-primary" href={links.email}>
                Send Email
              </a>
              <a className="button button-secondary" href={links.cv} target="_blank" rel="noreferrer">
                Open CV
              </a>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

export default App;
