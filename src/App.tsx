import { useRef, type ReactNode } from 'react'
import { siGithub } from 'simple-icons'
import { GardenFigure } from './components/GardenFigure'
import { History } from './components/History'
import { Arrow, Icon } from './components/Icon'
import { ProjectCard } from './components/ProjectCard'
import { about, links, projects, record } from './data/content'
import { stack } from './data/stack'
import { LangContext, useLang, type Lang } from './i18n'
import { useReveal } from './useReveal'

const sections = [
  { id: 'sobre', nav: { pt: 'Sobre', en: 'About' }, title: { pt: 'Sobre mim', en: 'About me' }, command: { pt: 'cat sobre.md', en: 'cat about.md' } },
  { id: 'stack', nav: 'Stack', title: 'Stack', command: 'ls stack/' },
  { id: 'projetos', nav: { pt: 'Projetos', en: 'Projects' }, title: { pt: 'Projetos', en: 'Projects' }, command: { pt: 'ls projetos/', en: 'ls projects/' } },
  { id: 'contato', nav: { pt: 'Contato', en: 'Contact' }, title: { pt: 'Contato', en: 'Contact' }, command: { pt: 'cat contatos.txt', en: 'cat contacts.txt' } },
]

const contacts = [
  ...(links.email
    ? [{ name: { pt: 'E-mail', en: 'E-mail' }, detail: links.email, href: `mailto:${links.email}`, path: 'M3 5h18v14H3zM3 6l9 7 9-7', line: true }]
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
  const { t } = useLang()
  const { id, title, command } = sections[index]
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <header className="section-head">
        <p className="prompt" aria-hidden="true">
          {t(command)}
        </p>
        <h2 id={`${id}-title`}>{t(title)}</h2>
      </header>
      {children}
    </section>
  )
}

function Topbar() {
  const { lang, t } = useLang()
  const menu = useRef<HTMLElement>(null)
  // Only the phone layout opens the nav as a popover; close it after a choice.
  const close = () => {
    if (menu.current?.matches(':popover-open')) menu.current.hidePopover()
  }

  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <a className="brand" href="#inicio">
          André Dias<span aria-hidden="true" />
        </a>
        <nav id="menu" ref={menu} popover="auto" aria-label={t({ pt: 'Seções', en: 'Sections' })}>
          {sections.map(({ id, nav }) => (
            <a key={id} href={`#${id}`} onClick={close}>
              {t(nav)}
            </a>
          ))}
        </nav>
        <a
          className="lang"
          href={lang === 'pt' ? 'en/' : '../'}
          hrefLang={lang === 'pt' ? 'en' : 'pt-BR'}
          aria-label={lang === 'pt' ? 'English version' : 'Versão em português'}
        >
          {lang === 'pt' ? 'EN' : 'PT'}
        </a>
        <button className="menu-button" type="button" popoverTarget="menu">
          menu
        </button>
      </div>
    </header>
  )
}

export function App({ lang }: { lang: Lang }) {
  return (
    <LangContext value={lang}>
      <Page />
    </LangContext>
  )
}

function Page() {
  const { t } = useLang()
  useReveal()

  return (
    <>
      <a className="skip" href="#conteudo">
        {t({ pt: 'Pular para o conteúdo', en: 'Skip to content' })}
      </a>
      <Topbar />

      <main id="conteudo" className="wrap">
        <div id="inicio" className="hero">
          <div>
            <p className="prompt" aria-hidden="true">
              whoami
            </p>
            <h1>
              {t({ pt: 'Projeto e construo sistemas computacionais, da', en: 'I design and build computer systems, from the' })}{' '}
              <em className="marked">web</em> {t({ pt: 'ao', en: 'to the' })} <em>kernel</em>.
            </h1>
            <p className="lead">
              {t({
                pt: 'Sou o André, estudante de Engenharia da Computação. Gosto de software no geral, da web ao desktop e às ferramentas.',
                en: 'I am André, a Computer Engineering student. I like software in general, from the web to the desktop and tooling.',
              })}
            </p>
            <p className="place">
              {t({ pt: 'São Paulo, Brasil. Em busca de estágio em TI.', en: 'São Paulo, Brazil. Looking for an IT internship.' })}
            </p>
            <div className="actions">
              <a className="button button-solid" href="#projetos">
                {t({ pt: 'Ver projetos', en: 'See projects' })}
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
                <p key={t(paragraph)}>{t(paragraph)}</p>
              ))}
            </div>
            <div className="sheet record">
              {record.map(({ title, rows }) => (
                <section key={t(title)}>
                  <h3 className="label">{t(title)}</h3>
                  <ul>
                    {rows.map(({ what, where, when }) => (
                      <li key={t(what)}>
                        <strong>{t(what)}</strong>
                        <span className="when">{t(when)}</span>
                        <span className="where">{t(where)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
          <History />
        </Section>

        <Section index={1}>
          <div className="sheet stack">
            {stack.map(({ group, items, studying }) => (
              <div key={t(group)} className="stack-row" data-studying={studying}>
                <h3 className="label">{t(group).toLowerCase()}/</h3>
                <ul>
                  {items.map(({ name, path, line }) => (
                    <li key={t(name)}>
                      <Icon path={path} line={line} />
                      {t(name)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section index={2}>
          <div className="projects">
            {projects.map((project) => (
              <ProjectCard key={t(project.title)} project={project} />
            ))}
          </div>
        </Section>

        <Section index={3}>
          <ul className="sheet contacts">
            {contacts.map(({ name, detail, href, path, line }) => (
              <li key={detail}>
                <a href={href}>
                  <Icon path={path} line={line} />
                  <strong>{t(name)}</strong>
                  <span>{detail}</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="wrap footer">
        <p>
          {t({ pt: 'André Dias, São Paulo. Visual inspirado no', en: 'André Dias, São Paulo. Design inspired by the' })}{' '}
          <a href="https://arthur-duarte-portfolio.com.br/pt/#top">{t({ pt: 'portfólio de Arthur Duarte', en: 'portfolio of Arthur Duarte' })}</a>.
        </p>
        <a className="button" href="#inicio">
          {t({ pt: 'Voltar ao topo', en: 'Back to top' })} <Icon line path="M12 20V4M5 11l7-7 7 7" />
        </a>
      </footer>
    </>
  )
}
