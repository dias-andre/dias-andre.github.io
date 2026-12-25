import type { Text } from '../i18n'

export const links = {
  // Set in .env.local; see .env.example.
  email: import.meta.env.VITE_CONTACT_EMAIL as string | undefined,
  github: 'https://github.com/dias-andre',
  linkedin: 'https://www.linkedin.com/in/andre-dias00/',
}

export const about: Text[] = [
  {
    pt: 'Sou desenvolvedor de software, com ênfase no back-end, e estudante de Engenharia da Computação. Procuro um estágio na área de TI.',
    en: 'I am a software developer with a focus on the back end, and a Computer Engineering student. I am looking for an internship in IT.',
  },
  {
    pt: 'No back-end, construo APIs REST em Java com Spring Boot e em Go, com autenticação, bancos relacionais e não relacionais e deploy em ambiente cloud.',
    en: 'On the back end, I build REST APIs in Java with Spring Boot and in Go, with authentication, relational and non-relational databases and cloud deployment.',
  },
  {
    pt: 'Também tenho muito interesse em sistemas e programação de baixo nível, um hobby em que hoje não consigo investir tanto quanto gostaria.',
    en: 'I am also very interested in systems and low-level programming, a hobby I cannot currently invest in as much as I would like.',
  },
  {
    pt: 'O próximo passo é a Engenharia de Dados. Estou estudando pipelines, modelagem em larga escala e processamento distribuído, e pretendo tirar certificações de nuvem.',
    en: 'My next step is Data Engineering. I am studying pipelines, large-scale data modeling and distributed processing, and I plan to earn cloud certifications.',
  },
]

export const record: { title: Text; rows: { what: Text; where: Text; when: Text }[] }[] = [
  {
    title: { pt: 'Trabalho', en: 'Work' },
    rows: [
      {
        what: { pt: 'Jovem Aprendiz Operacional', en: 'Operations Apprentice' },
        where: {
          pt: 'Interfile, nas operações do Itaú Unibanco: back office e análise de contratos de crédito consignado',
          en: 'Interfile, in Itaú Unibanco operations: back office and review of payroll loan contracts',
        },
        when: { pt: 'desde out 2026', en: 'since Oct 2026' },
      },
    ],
  },
  {
    title: { pt: 'Formação', en: 'Education' },
    rows: [
      {
        what: { pt: 'Engenharia da Computação', en: 'Computer Engineering' },
        where: 'Universidade São Judas Tadeu',
        when: { pt: 'cursando', en: 'in progress' },
      },
      {
        what: { pt: 'Técnico em Desenvolvimento de Sistemas', en: 'Technical degree in Systems Development' },
        where: {
          pt: 'ETEC de Taboão da Serra, onde também fui monitor da área',
          en: 'ETEC de Taboão da Serra, where I was also a teaching assistant',
        },
        when: { pt: '2023 a 2025', en: '2023 to 2025' },
      },
    ],
  },
  {
    title: { pt: 'Prêmios', en: 'Awards' },
    rows: [
      { what: { pt: 'Bronze na OBT', en: 'Bronze at OBT' }, where: 'Ignis Zero', when: '2025' },
      { what: { pt: '3º lugar no App Challenge', en: '3rd place at App Challenge' }, where: 'Ignis Zero', when: '2025' },
      { what: { pt: '11º lugar geral na FETEPS', en: '11th place overall at FETEPS' }, where: 'P.E.T.', when: '2025' },
    ],
  },
]

export type Project = {
  title: Text
  description: Text
  tags: Text[]
  stamp?: Text
  /** Repository name in repos.json; the card shows its GitHub data. */
  repo?: string
  /** Facts for projects without a public repository. */
  facts?: [Text, Text][]
}

const team: [Text, Text] = [{ pt: 'Contexto', en: 'Context' }, { pt: 'ETEC, em equipe', en: 'ETEC, team project' }]
const year: [Text, Text] = [{ pt: 'Ano', en: 'Year' }, '2025']
const role: Text = { pt: 'Meu papel', en: 'My role' }

export const projects: Project[] = [
  {
    title: 'Shield',
    repo: 'shield',
    stamp: 'Beta',
    description: {
      pt: 'Ferramenta de linha de comando para Linux que guarda servidores SSH e chaves privadas em um cofre criptografado. Ele abre com um PIN e, por padrão, com uma chave do chaveiro do sistema. Nenhuma chave precisa ficar em texto puro no disco.',
      en: 'A Linux command-line tool that keeps SSH servers and private keys in an encrypted vault. It opens with a PIN and, by default, a key from the system keyring. No key needs to sit on disk in plain text.',
    },
    tags: ['Go', 'AES-256-GCM', 'ML-KEM-1024', 'Argon2id', 'systemd'],
  },
  {
    title: 'garden',
    repo: 'garden',
    description: {
      pt: 'Biblioteca de worker pool genérica para Go, sem dependências externas. Tem novas tentativas com backoff, limite de taxa e dead letter para o que falhar de vez. O diagrama do início desta página mostra como ela funciona.',
      en: 'A generic worker pool library for Go with no external dependencies. It has retries with backoff, rate limiting and dead letters for what fails for good. The diagram at the top of this page shows how it works.',
    },
    tags: ['Go', 'Generics', { pt: 'Concorrência', en: 'Concurrency' }, 'sync.Cond'],
  },
  {
    title: 'garden-send',
    repo: 'garden-send',
    stamp: { pt: 'Prova de conceito', en: 'Proof of concept' },
    description: {
      pt: 'Coloca o garden à prova com uma campanha de e-mails. O estado de cada entrega fica no PostgreSQL, então um envio interrompido continua de onde parou. O Grafana mostra fila, tentativas e erros. Nenhum e-mail real é enviado.',
      en: 'Puts garden to the test with an e-mail campaign. The state of each delivery is kept in PostgreSQL, so an interrupted send resumes where it stopped. Grafana shows the queue, attempts and errors. No real e-mail is sent.',
    },
    tags: ['Go', 'PostgreSQL', 'Prometheus', 'Grafana', 'Docker Compose'],
  },
  {
    title: 'Beedle Deals',
    repo: 'beedle-deals',
    description: {
      pt: 'Bot que recebe uma oferta por API REST e publica a mensagem pronta em canais do Discord. O título e a descrição são gerados por IA uma única vez por produto, e ofertas repetidas não são publicadas de novo.',
      en: 'A bot that receives a deal through a REST API and posts a ready message to Discord channels. AI writes the title and description only once per product, and repeated deals are not posted again.',
    },
    tags: ['Java', 'Spring Boot', { pt: 'API REST', en: 'REST API' }, 'Discord', 'Docker'],
  },
  {
    title: 'My Own Kernel',
    repo: 'my-own-kernel',
    stamp: { pt: 'Arquivado', en: 'Archived' },
    description: {
      pt: 'Kernel x86_64 escrito para entender como um computador inicia e como o sistema conversa com o hardware. Inicia por UEFI e tem paginação, interrupções, gerência de memória, escalonador e chamadas de sistema. Começou em C e migrou para Zig. Precisei abandonar o projeto porque outros projetos e a vida acadêmica passaram a exigir o meu tempo.',
      en: 'An x86_64 kernel written to understand how a computer boots and how the system talks to the hardware. It boots through UEFI and has paging, interrupts, memory management, a scheduler and system calls. It started in C and moved to Zig. I had to leave the project because other projects and academic life were demanding my time.',
    },
    tags: ['Zig', 'Assembly', 'x86_64', 'UEFI', 'QEMU'],
  },
  {
    title: { pt: 'Prevenção a incêndios com IoT', en: 'IoT fire prevention' },
    stamp: { pt: 'Bronze na OBT', en: 'Bronze at OBT' },
    description: {
      pt: 'Sistema da equipe Ignis Zero que monitora ambientes e envia alertas em tempo real, com um microcontrolador ESP32, back-end em PHP e app em React Native. Liderei a apresentação do projeto diante da banca.',
      en: 'A system by team Ignis Zero that monitors spaces and sends real-time alerts, with an ESP32 microcontroller, a PHP back end and a React Native app. I led the project presentation to the judges.',
    },
    tags: ['ESP32', 'PHP', 'React Native'],
    facts: [
      team,
      year,
      [role, { pt: 'Liderança da apresentação', en: 'Presentation lead' }],
      ['OBT 2025', 'Bronze'],
      ['App Challenge', { pt: '3º lugar', en: '3rd place' }],
    ],
  },
  {
    title: 'P.E.T. (Print Experience Technology)',
    stamp: { pt: '11º na FETEPS', en: '11th at FETEPS' },
    description: {
      pt: 'Sistema embarcado que transforma garrafas PET em filamento para impressão 3D. Adaptamos a proposta à escola, com um ciclo de reaproveitamento dos resíduos da própria ETEC. Liderei a organização da apresentação.',
      en: 'An embedded system that turns PET bottles into 3D printing filament. We adapted the idea to our school, with a cycle that reuses the waste of the ETEC itself. I led the organization of the presentation.',
    },
    tags: [
      'C++',
      { pt: 'Microcontroladores', en: 'Microcontrollers' },
      { pt: 'Impressão 3D', en: '3D printing' },
    ],
    facts: [
      team,
      year,
      [role, { pt: 'Organização da apresentação', en: 'Presentation organizer' }],
      ['FETEPS 2025', { pt: '11º lugar geral', en: '11th overall' }],
    ],
  },
]
