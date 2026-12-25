export const links = {
  // Set in .env.local; see .env.example.
  email: import.meta.env.VITE_CONTACT_EMAIL as string | undefined,
  github: 'https://github.com/dias-andre',
  linkedin: 'https://www.linkedin.com/in/andre-dias00/',
}

export const about = [
  'Sou desenvolvedor de software, com ênfase no back-end, e estudante de Engenharia da Computação. Procuro um estágio na área de TI.',
  'No back-end, construo APIs REST em Java com Spring Boot e em Go, com autenticação, bancos relacionais e não relacionais e deploy em ambiente cloud.',
  'Também tenho muito interesse em sistemas e programação de baixo nível, um hobby em que hoje não consigo investir tanto quanto gostaria.',
  'O próximo passo é a Engenharia de Dados. Estou estudando pipelines, modelagem em larga escala e processamento distribuído, e pretendo tirar certificações de nuvem.',
]

export const record: { title: string; rows: { what: string; where: string; when: string }[] }[] = [
  {
    title: 'Trabalho',
    rows: [
      {
        what: 'Jovem Aprendiz Operacional',
        where: 'Interfile, nas operações do Itaú Unibanco: back office e análise de contratos de crédito consignado',
        when: 'desde out 2026',
      },
    ],
  },
  {
    title: 'Formação',
    rows: [
      { what: 'Engenharia da Computação', where: 'Universidade São Judas Tadeu', when: 'cursando' },
      {
        what: 'Técnico em Desenvolvimento de Sistemas',
        where: 'ETEC de Taboão da Serra, onde também fui monitor da área',
        when: '2023 a 2025',
      },
    ],
  },
  {
    title: 'Prêmios',
    rows: [
      { what: 'Bronze na OBT', where: 'Ignis Zero', when: '2025' },
      { what: '3º lugar no App Challenge', where: 'Ignis Zero', when: '2025' },
      { what: '11º lugar geral na FETEPS', where: 'P.E.T.', when: '2025' },
    ],
  },
]

export type Project = {
  title: string
  description: string
  tags: string[]
  stamp?: string
  /** Repository name in repos.json; the card shows its GitHub data. */
  repo?: string
  /** Facts for projects without a public repository. */
  facts?: [string, string][]
}

export const projects: Project[] = [
  {
    title: 'Shield',
    repo: 'shield',
    stamp: 'Beta',
    description:
      'Ferramenta de linha de comando para Linux que guarda servidores SSH e chaves privadas em um cofre criptografado. Ele abre com um PIN e, por padrão, com uma chave do chaveiro do sistema. Nenhuma chave precisa ficar em texto puro no disco.',
    tags: ['Go', 'AES-256-GCM', 'ML-KEM-1024', 'Argon2id', 'systemd'],
  },
  {
    title: 'garden',
    repo: 'garden',
    description:
      'Biblioteca de worker pool genérica para Go, sem dependências externas. Tem novas tentativas com backoff, limite de taxa e dead letter para o que falhar de vez. O diagrama do início desta página mostra como ela funciona.',
    tags: ['Go', 'Generics', 'Concorrência', 'sync.Cond'],
  },
  {
    title: 'garden-send',
    repo: 'garden-send',
    stamp: 'Prova de conceito',
    description:
      'Coloca o garden à prova com uma campanha de e-mails. O estado de cada entrega fica no PostgreSQL, então um envio interrompido continua de onde parou. O Grafana mostra fila, tentativas e erros. Nenhum e-mail real é enviado.',
    tags: ['Go', 'PostgreSQL', 'Prometheus', 'Grafana', 'Docker Compose'],
  },
  {
    title: 'Beedle Deals',
    repo: 'beedle-deals',
    description:
      'Bot que recebe uma oferta por API REST e publica a mensagem pronta em canais do Discord. O título e a descrição são gerados por IA uma única vez por produto, e ofertas repetidas não são publicadas de novo.',
    tags: ['Java', 'Spring Boot', 'API REST', 'Discord', 'Docker'],
  },
  {
    title: 'My Own Kernel',
    repo: 'my-own-kernel',
    stamp: 'Arquivado',
    description:
      'Kernel x86_64 escrito para entender como um computador inicia e como o sistema conversa com o hardware. Inicia por UEFI e tem paginação, interrupções, gerência de memória, escalonador e chamadas de sistema. Começou em C e migrou para Zig. Precisei abandonar o projeto porque outros projetos e a vida acadêmica passaram a exigir o meu tempo.',
    tags: ['Zig', 'Assembly', 'x86_64', 'UEFI', 'QEMU'],
  },
  {
    title: 'Prevenção a incêndios com IoT',
    stamp: 'Bronze na OBT',
    description:
      'Sistema da equipe Ignis Zero que monitora ambientes e envia alertas em tempo real, com um microcontrolador ESP32, back-end em PHP e app em React Native. Liderei a apresentação do projeto diante da banca.',
    tags: ['ESP32', 'PHP', 'React Native'],
    facts: [
      ['Contexto', 'ETEC, em equipe'],
      ['Ano', '2025'],
      ['Meu papel', 'Liderança da apresentação'],
      ['OBT 2025', 'Bronze'],
      ['App Challenge', '3º lugar'],
    ],
  },
  {
    title: 'P.E.T. (Print Experience Technology)',
    stamp: '11º na FETEPS',
    description:
      'Sistema embarcado que transforma garrafas PET em filamento para impressão 3D. Adaptamos a proposta à escola, com um ciclo de reaproveitamento dos resíduos da própria ETEC. Liderei a organização da apresentação.',
    tags: ['C++', 'Microcontroladores', 'Impressão 3D'],
    facts: [
      ['Contexto', 'ETEC, em equipe'],
      ['Ano', '2025'],
      ['Meu papel', 'Organização da apresentação'],
      ['FETEPS 2025', '11º lugar geral'],
    ],
  },
]
