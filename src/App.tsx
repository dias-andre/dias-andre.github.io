import { useRef, type ReactNode } from 'react'
import { siGithub } from 'simple-icons'
import { GardenFigure } from './components/GardenFigure'
import { Arrow, Icon } from './components/Icon'
import { Journey } from './components/Journey'
import { ProjectCard } from './components/ProjectCard'
import { about, links, projects } from './data/content'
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
          André Dias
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
          href={lang === 'en' ? 'pt/' : '../'}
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
          <div className="hero-main">
            <h1>
              André Dias, <em>{t({ pt: 'estudante de Engenharia da Computação', en: 'Computer Engineering student' })}</em>
            </h1>
            <p className="lead">
              {t({
                pt: 'Projeto e construo sistemas computacionais, da web ao kernel.',
                en: 'I design and build computer systems, from the web to the kernel.',
              })}
            </p>
          </div>
          <GardenFigure />
          <div className="hero-foot">
            <ul>
              <li>{t({ pt: 'Em busca de estágio em TI', en: 'Looking for an IT internship' })}</li>
              <li>{t({ pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' })}</li>
            </ul>
            <ul>
              {contacts
                .filter(({ name }) => name === 'GitHub' || name === 'LinkedIn')
                .map(({ name, href, path, line }) => (
                  <li key={href}>
                    <a href={href} aria-label={t(name)}>
                      <Icon path={path} line={line} />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <Section index={0}>
          <div className="about prose">
            {about.map((paragraph) => (
              <p key={t(paragraph)}>{t(paragraph)}</p>
            ))}
          </div>
          <Journey />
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
