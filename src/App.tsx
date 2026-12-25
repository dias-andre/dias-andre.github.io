import type { ReactNode } from 'react'
import { siGithub } from 'simple-icons'
import { Crosshair } from './components/Crosshair'
import { GardenFigure } from './components/GardenFigure'
import { Arrow, Icon } from './components/Icon'
import { ProjectCard } from './components/ProjectCard'
import { about, links, projects, record } from './data/content'
import { stack } from './data/stack'

const sections = [
  { id: 'sobre', nav: 'Sobre', title: 'Sobre mim' },
  { id: 'stack', nav: 'Stack', title: 'Stack' },
  { id: 'projetos', nav: 'Projetos', title: 'Projetos' },
  { id: 'contato', nav: 'Contato', title: 'Contato' },
]

const contacts = [
  ...(links.email
    ? [{ name: 'E-mail', detail: links.email, href: `mailto:${links.email}`, path: 'M3 5h18v14H3zM3 6l9 7 9-7', line: true }]
    : []),
  { name: 'GitHub', detail: 'dias-andre', href: links.github, path: siGithub.path, line: false },
  {
    name: 'LinkedIn',
    detail: 'andre-dias00',
    href: links.linkedin,
    path: 'M3 3h18v18H3zM8 11v6M8 7v.5M12 17v-6M12 13.5c0-3 4.5-3 4.5 0V17',
    line: true,
  },
]

function Section({ index, children }: { index: number; children: ReactNode }) {
  const { id, title } = sections[index]
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <header className="section-head">
        <span className="outline-number" aria-hidden="true">
          0{index + 1}
        </span>
        <div>
          <p className="label">
            Folha 0{index + 1} / 0{sections.length}
          </p>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
      </header>
      {children}
    </section>
  )
}

export function App() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Crosshair />
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="brand" href="#inicio">
            André Dias<span>.</span>
          </a>
          <nav aria-label="Seções">
            {sections.map(({ id, nav }) => (
              <a key={id} href={`#${id}`}>
                {nav}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="conteudo" className="wrap">
        <div id="inicio" className="hero">
          <div>
            <h1>
              Escrevo o <em className="marked">back-end</em> e, às vezes, o <em>kernel</em>.
            </h1>
            <p className="dimension">
              <span>Do ESP32 à nuvem</span>
            </p>
            <p className="lead">
              Sou o André, estudante de Engenharia da Computação. Construo APIs em Java e Go, ferramentas para Linux e
              sistemas embarcados.
            </p>
            <p className="place">São Paulo, Brasil. Em busca de estágio em TI.</p>
            <div className="actions">
              <a className="button button-solid" href="#projetos">
                Ver projetos
              </a>
              <a className="button" href={links.github}>
                GitHub <Arrow />
              </a>
            </div>
          </div>
          <GardenFigure />
        </div>

        <Section index={0}>
          <div className="about">
            <div className="prose">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="sheet record">
              {record.map(({ title, rows }) => (
                <section key={title}>
                  <h3 className="label">{title}</h3>
                  <ul>
                    {rows.map(({ what, where, when }) => (
                      <li key={what}>
                        <strong>{what}</strong>
                        <span className="when">{when}</span>
                        <span className="where">{where}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </Section>

        <Section index={1}>
          <div className="sheet stack">
            {stack.map(({ group, items, studying }) => (
              <div key={group} className="stack-row" data-studying={studying}>
                <h3 className="label">{group}</h3>
                <ul>
                  {items.map(({ name, path, line }) => (
                    <li key={name}>
                      <Icon path={path} line={line} />
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section index={2}>
          <div className="projects">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} number={index + 1} />
            ))}
          </div>
        </Section>

        <Section index={3}>
          <ul className="sheet contacts">
            {contacts.map(({ name, detail, href, path, line }) => (
              <li key={name}>
                <a href={href}>
                  <Icon path={path} line={line} />
                  <strong>{name}</strong>
                  <span>{detail}</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="wrap footer">André Dias, São Paulo</footer>
    </>
  )
}
