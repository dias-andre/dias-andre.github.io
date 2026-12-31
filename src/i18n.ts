import { createContext, useContext } from 'react'

export type Lang = 'pt' | 'en'

/** A string that is the same in both languages, or one version of each. */
export type Text = string | Record<Lang, string>

export const LangContext = createContext<Lang>('pt')

export function useLang() {
  const lang = useContext(LangContext)
  return { lang, t: (text: Text) => (typeof text === 'string' ? text : text[lang]) }
}

/** The English page lives in /en/; everything else is Portuguese. */
export const langFromPath = (path: string): Lang => (/\/en(\/(index\.html)?)?$/.test(path) ? 'en' : 'pt')

export const meta: Record<Lang, { locale: string; title: string; description: string; summary: string }> = {
  pt: {
    locale: 'pt-BR',
    title: 'André Dias | Desenvolvedor de software',
    description:
      'André Dias, desenvolvedor de software (Java, Spring Boot e Go) e estudante de Engenharia da Computação em São Paulo. Em busca de estágio.',
    summary: 'Desenvolvedor de software.',
  },
  en: {
    locale: 'en',
    title: 'André Dias | Software developer',
    description: 'André Dias, software developer (Java, Spring Boot and Go) and Computer Engineering student in São Paulo, Brazil. Looking for an internship.',
    summary: 'Software developer.',
  },
}
