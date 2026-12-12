import { education, experience, profile, projects, skills, type Project } from './content'

const nav = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-neutral-200 py-14 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-8">
      <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.14em] text-neutral-400 sm:mb-0 sm:pt-1">{title}</h2>
      <div>{children}</div>
    </section>
  )
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="inline-flex items-center gap-1 text-sm font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-accent hover:text-accent"
    >
      {children}
      {external && <span aria-hidden className="text-xs">↗</span>}
    </a>
  )
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article
      className={
        p.featured
          ? 'rounded-xl border border-neutral-200 bg-neutral-50/60 p-6'
          : 'px-0 py-2'
      }
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold text-neutral-900">{p.name}</h3>
        {p.featured && (
          <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">Featured</span>
        )}
      </div>
      <p className="mt-0.5 text-sm text-neutral-500">{p.tagline}</p>
      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-neutral-700">
        {p.description.map((d) => (
          <p key={d}>{d}</p>
        ))}
      </div>
      {p.stack && (
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s} className="rounded-md border border-neutral-200 bg-white px-2 py-0.5 text-xs text-neutral-600">
              {s}
            </li>
          ))}
        </ul>
      )}
      {p.links && (
        <div className="mt-5 flex gap-5">
          {p.links.map((l) => (
            <ExternalLink key={l.href} href={l.href}>
              {l.label}
            </ExternalLink>
          ))}
        </div>
      )}
    </article>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-neutral-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <a href="#top" className="text-sm font-semibold text-neutral-900">
            {profile.name}
          </a>
          <nav className="hidden gap-6 sm:flex">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="text-sm text-neutral-500 transition-colors hover:text-neutral-900">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-3xl px-6">
        <section className="py-20 sm:py-28">
          <p className="text-sm font-medium text-accent">{profile.role}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">{profile.name}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent"
            >
              Get in touch
            </a>
            {profile.links.map((l) => (
              <ExternalLink key={l.label} href={l.href}>
                {l.label}
              </ExternalLink>
            ))}
          </div>
        </section>

        <Section id="projects" title="Projects">
          <div className="space-y-10">
            {projects.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="space-y-10">
            {experience.map((r) => (
              <li key={r.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold text-neutral-900">{r.company}</h3>
                  <span className="text-sm tabular-nums text-neutral-400">{r.dates}</span>
                </div>
                <p className="text-sm text-neutral-500">{r.title}</p>
                <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-neutral-700">
                  {r.bullets.map((b) => (
                    <li key={b} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-neutral-300">
                      {b}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="mt-12 rounded-lg border border-neutral-200 p-5">
            <h3 className="font-semibold text-neutral-900">{education.school}</h3>
            <p className="text-sm text-neutral-500">
              {education.degree} · {education.detail}
            </p>
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-5">
            {skills.map((g) => (
              <div key={g.group} className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
                <dt className="text-sm font-medium text-neutral-900">{g.group}</dt>
                <dd className="mt-1 text-[15px] text-neutral-600 sm:mt-0">{g.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-lg text-[15px] leading-relaxed text-neutral-700">
            I'm looking for new grad roles where my technical and product background both matter. The fastest way to reach me is email.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-block text-lg font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            {profile.email}
          </a>
        </Section>
      </main>

      <footer className="mx-auto max-w-3xl px-6 pb-12 pt-4 text-xs text-neutral-400">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </footer>
    </div>
  )
}
