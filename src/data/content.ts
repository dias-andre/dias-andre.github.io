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

type Milestone = {
  year: string
  title: Text
  detail?: Text
  awards?: { prizes: Text[]; project: string; summary: Text }[]
}

/** Oldest first; each year appears once. */
export const history: Milestone[] = [
  {
    year: '2021',
    title: { pt: 'Primeiros passos', en: 'First steps' },
    detail: {
      pt: 'Comecei a estudar desenvolvimento com os Nanocourses da FIAP.',
      en: 'I started studying software development with FIAP Nanocourses.',
    },
  },
  {
    year: '2023',
    title: { pt: 'Entrada na ETEC', en: 'Joined ETEC' },
    detail: {
      pt: 'Curso técnico em Desenvolvimento de Sistemas na ETEC de Taboão da Serra, onde também fui monitor da área.',
      en: 'Technical degree in Systems Development at ETEC de Taboão da Serra, where I was also a teaching assistant.',
    },
  },
  {
    year: '2025',
    title: { pt: 'Premiações', en: 'Awards' },
    awards: [
      {
        prizes: [
          { pt: 'Bronze na OBT', en: 'Bronze at OBT' },
          { pt: '3º lugar técnico no App Challenge', en: '3rd technical place at App Challenge' },
        ],
        project: 'Ignis Zero',
        summary: {
          pt: 'Sistema IoT de prevenção a incêndios com alertas em tempo real, unindo ESP32, back-end em PHP e app em React Native.',
          en: 'An IoT fire prevention system with real-time alerts, combining an ESP32, a PHP back end and a React Native app.',
        },
      },
      {
        prizes: [{ pt: '11º lugar geral na FETEPS', en: '11th place overall at FETEPS' }],
        project: 'P.E.T.',
        summary: {
          pt: 'Sistema embarcado para reciclar garrafas PET na escola, com eletrônica e C\u2060+\u2060+ em microcontroladores.',
          en: 'An embedded system for recycling PET bottles at school, with electronics and C\u2060+\u2060+ on microcontrollers.',
        },
      },
    ],
  },
  {
    year: '2026',
    title: { pt: 'Primeiro trabalho', en: 'First job' },
    detail: {
      pt: 'Jovem Aprendiz na Interfile, terceirizada que atende as operações do Itaú Unibanco.',
      en: 'Apprentice at Interfile, a contractor serving Itaú Unibanco operations.',
    },
  },
  {
    year: '2027',
    title: { pt: 'Engenharia da Computação', en: 'Computer Engineering' },
    detail: {
      pt: 'Ingresso na Universidade São Judas Tadeu.',
      en: 'Enrolled at Universidade São Judas Tadeu.',
    },
  },
]

export type Project = {
  title: Text
  description: Text
  /** Topics shown when the card is expanded. */
  details?: { title: Text; text: Text }[]
  tags: Text[]
  stamp?: Text
  /** Repository name in repos.json; the card shows its GitHub data. */
  repo: string
}

export const projects: Project[] = [
  {
    title: 'Shield',
    repo: 'shield',
    stamp: 'Beta',
    description: {
      pt: 'Cofre local e criptografado de credenciais SSH para Linux. Você acessa os seus servidores sem deixar chaves privadas em plain text no disco.',
      en: 'A local, encrypted vault for SSH credentials on Linux. You reach your servers without leaving private keys in plain text on disk.',
    },
    details: [
      {
        title: { pt: 'Arquitetura', en: 'Architecture' },
        text: {
          pt: 'A CLI conversa por gRPC, em um Unix socket, com um daemon, o único que abre o cofre. Tudo roda no espaço do usuário, sem root.',
          en: 'The CLI talks over gRPC, on a Unix socket, to a daemon, the only process that opens the vault. Everything runs in user space, without root.',
        },
      },
      {
        title: { pt: 'Chave isolada', en: 'Isolated key' },
        text: {
          pt: 'O shield ssh nunca recebe a chave privada. O daemon cria um ssh-agent efêmero, somente leitura, restrito ao processo que o chamou.',
          en: 'shield ssh never receives the private key. The daemon creates a short-lived, read-only ssh-agent, restricted to the calling process.',
        },
      },
      {
        title: { pt: 'Criptografia', en: 'Encryption' },
        text: {
          pt: 'Suíte híbrida pós-quântica (ML-KEM-1024 + AES-256-GCM) por padrão, com derivação de chave por Argon2id e HKDF.',
          en: 'A hybrid post-quantum suite (ML-KEM-1024 + AES-256-GCM) by default, with key derivation through Argon2id and HKDF.',
        },
      },
      {
        title: { pt: 'Desbloqueio', en: 'Unlocking' },
        text: {
          pt: 'Por padrão, exige dois fatores: o PIN e uma parte da chave guardada no chaveiro do sistema. O cofre se tranca após 15 minutos.',
          en: 'Two factors by default: the PIN and a key share held in the system keyring. The vault locks itself after 15 minutes.',
        },
      },
      {
        title: { pt: 'Engenharia', en: 'Engineering' },
        text: {
          pt: 'Arquitetura hexagonal, escrita atômica, migração de schema, backup antes de substituir o cofre e releases assinadas.',
          en: 'Hexagonal architecture, atomic writes, schema migration, a backup before the vault is replaced and signed releases.',
        },
      },
      {
        title: { pt: 'Limites', en: 'Limits' },
        text: {
          pt: 'Protege principalmente os dados em repouso. Com o cofre aberto, um processo malicioso do mesmo usuário pode pedir credenciais; o root está fora do escopo.',
          en: 'It mainly protects data at rest. While the vault is open, a malicious process of the same user can ask for credentials; root is out of scope.',
        },
      },
    ],
    tags: ['Go', 'AES-256-GCM', 'ML-KEM-1024', 'Argon2id', 'systemd'],
  },
  {
    title: 'garden',
    repo: 'garden',
    description: {
      pt: 'Biblioteca Go pronta para usar em processamento de tarefas em background. Você passa uma função, escolhe quantos workers quer e começa a enfileirar. Sem dependências externas.',
      en: 'A ready-to-use Go library for background job processing. Hand it a function, choose how many workers you want and start queuing. No external dependencies.',
    },
    details: [
      {
        title: { pt: 'Para plugar e usar', en: 'Plug and play' },
        text: {
          pt: 'NewQueue, Serve e Push bastam. A lib cuida das goroutines, da fila e do encerramento, sem exigir um message broker.',
          en: 'NewQueue, Serve and Push are enough. The library handles the goroutines, the queue and the shutdown, with no message broker required.',
        },
      },
      {
        title: { pt: 'Falhas', en: 'Failures' },
        text: {
          pt: 'Retry automático com backoff configurável. O que falhar de vez vai para um handler de dead letter.',
          en: 'Automatic retries with configurable backoff. What fails for good goes to a dead-letter handler.',
        },
      },
      {
        title: { pt: 'Controle de carga', en: 'Load control' },
        text: {
          pt: 'Número fixo de workers e rate limiting global (token bucket). O Push não bloqueia: um buffer sem limite absorve os picos.',
          en: 'A fixed number of workers and global rate limiting (token bucket). Push does not block: an unbounded buffer absorbs bursts.',
        },
      },
      {
        title: 'Graceful shutdown',
        text: {
          pt: 'É possível processar tudo o que está na fila antes de parar, com um prazo máximo, ou encerrar de imediato.',
          en: 'Process everything in the queue before stopping, within a deadline, or close right away.',
        },
      },
      {
        title: { pt: 'Persistência', en: 'Persistence' },
        text: {
          pt: 'A PersistentQueue registra o estado de cada item no armazenamento que você escolher, por meio de hooks. Ainda em desenvolvimento.',
          en: 'PersistentQueue records the state of each item in the storage you choose, through hooks. Still in development.',
        },
      },
      {
        title: { pt: 'Quando usar', en: 'When to use it' },
        text: {
          pt: 'CLIs, scripts e serviços pequenos ou médios. Não substitui um broker em sistemas distribuídos de grande escala.',
          en: 'CLIs, scripts and small or medium services. It does not replace a broker in large distributed systems.',
        },
      },
    ],
    tags: [
      'Go',
      'Generics',
      'Background jobs',
      { pt: 'Concorrência', en: 'Concurrency' },
      'Retry + backoff',
      'Dead letter',
      'Rate limiting',
      'Graceful shutdown',
    ],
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
]
