import type { Text } from '../i18n'

export const links = {
  // Set in .env.local; see .env.example.
  email: import.meta.env.VITE_CONTACT_EMAIL as string | undefined,
  github: 'https://github.com/dias-andre',
  linkedin: 'https://www.linkedin.com/in/andre-dias00/',
}

export const about: Text[] = [
  {
    pt: 'Sou desenvolvedor de software e estudante de Engenharia da Computação. Procuro um estágio na área de TI.',
    en: 'I am a software developer and a Computer Engineering student. I am looking for an internship in IT.',
  },
  {
    pt: 'Gosto de software no geral: aplicações web, APIs, ferramentas de linha de comando e bibliotecas, com autenticação, bancos de dados e deploy em nuvem.',
    en: 'I like software in general: web applications, APIs, command-line tools and libraries, with authentication, databases and cloud deployment.',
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
  period: Text
  current?: boolean
  title: Text
  place?: Text
  items?: Text[]
  /** Subsections stacked under the items, such as a project led during the course. */
  topics?: { title: Text; items: Text[] }[]
  awards?: { prizes: Text[]; project: string; summary: Text }[]
}

/** In the order shown: newest first. */
export const history: Milestone[] = [
  {
    period: '2027 – 2031',
    title: { pt: 'Engenharia da Computação', en: 'Computer Engineering' },
    place: { pt: 'na Universidade São Judas Tadeu', en: 'at Universidade São Judas Tadeu' },
    items: [{ pt: 'Ingresso na graduação.', en: 'Enrolled in the degree.' }],
  },
  {
    period: { pt: '2026 – atual', en: '2026 – present' },
    current: true,
    title: { pt: 'Jovem Aprendiz Operacional', en: 'Operations Apprentice' },
    place: { pt: 'na Interfile', en: 'at Interfile' },
    items: [
      {
        pt: 'Atuo nas operações do Itaú Unibanco, pela Interfile Serviços de BPO, apoiando rotinas de back office.',
        en: 'I work on Itaú Unibanco operations, through Interfile Serviços de BPO, supporting back-office routines.',
      },
      {
        pt: 'Análise de contratos de crédito consignado.',
        en: 'Analysis of payroll loan contracts.',
      },
      {
        pt: 'Contribuo com a organização e a qualidade das entregas nas operações bancárias.',
        en: 'I contribute to the organization and quality of deliveries in banking operations.',
      },
    ],
  },
  {
    period: '2023 – 2025',
    title: { pt: 'Desenvolvimento de Sistemas', en: 'Systems Development' },
    place: { pt: 'na ETEC de Taboão da Serra', en: 'at ETEC de Taboão da Serra' },
    items: [
      {
        pt: 'Minha primeira experiência acadêmica em tecnologia, no curso técnico integrado ao Ensino Médio (equivalente ao High School).',
        en: 'My first academic experience in technology, in a technical program integrated with high school.',
      },
      {
        pt: 'Aprofundei lógica e linguagens de programação, com destaque para a metodologia da escola, baseada em projetos interdisciplinares.',
        en: 'I deepened my knowledge of programming logic and programming languages, with a highlight on the school methodology of interdisciplinary projects.',
      },
    ],
    // Written in STAR order: situation, task, action and result.
    topics: [
      {
        title: { pt: 'Monitoria voluntária', en: 'Volunteer teaching assistance' },
        items: [
          {
            pt: 'Projeto totalmente voluntário na própria ETEC, coordenado por mim e mais 4 alunos.',
            en: 'A fully volunteer project at ETEC itself, coordinated by me and 4 other students.',
          },
          {
            pt: 'Meu papel era ensinar fundamentos de desenvolvimento a uma turma de cerca de 10 alunos.',
            en: 'My role was to teach development fundamentals to a group of about 10 students.',
          },
          {
            pt: 'Ministrei aulas em um laboratório da escola sobre lógica de programação, modelagem de dados e boas práticas de desenvolvimento de software.',
            en: 'I taught classes in a school lab on programming logic, data modeling and good software development practices.',
          },
          {
            pt: 'Em cerca de 6 meses, formamos novos monitores, que deram continuidade ao projeto nos anos seguintes.',
            en: 'In about 6 months, we trained new teaching assistants, who carried the project on in the following years.',
          },
        ],
      },
    ],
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
    period: '2021',
    title: { pt: 'Onde tudo começou', en: 'Where it all started' },
    place: { pt: 'nos Nanocourses da FIAP', en: 'with FIAP Nanocourses' },
    items: [
      {
        pt: 'Por volta dos 15 anos, antes mesmo de entrar no Ensino Médio, dei o meu primeiro start na programação com os Nanocourses, cursos gratuitos da FIAP.',
        en: 'At around 15, before even starting high school, I made my first start in programming with FIAP Nanocourses, which are free courses.',
      },
      {
        pt: 'Estudava por conta própria: lia as apostilas e colocava o conteúdo em prática programando em Python.',
        en: 'I studied on my own: I read the course handouts and put them into practice by programming in Python.',
      },
      {
        pt: 'Foi o primeiro contato que despertou a vontade de seguir na tecnologia e me levou, depois, ao curso técnico.',
        en: 'It was the first contact that made me want to follow a path in technology and later led me to the technical program.',
      },
    ],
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
      pt: 'Prova de conceito que coloca o garden à prova com uma campanha de e-mails. Um envio interrompido continua de onde parou. Nenhum e-mail real é enviado.',
      en: 'A proof of concept that puts garden to the test with an e-mail campaign. An interrupted send resumes where it stopped. No real e-mail is sent.',
    },
    details: [
      {
        title: { pt: 'Por que existe', en: 'Why it exists' },
        text: {
          pt: 'Para usar o garden como um usuário de fora. O teste revelou quatro bugs na biblioteca, corrigidos na versão 0.1.1.',
          en: 'To use garden as an outside user would. The exercise uncovered four bugs in the library, fixed in version 0.1.1.',
        },
      },
      {
        title: { pt: 'Estado durável', en: 'Durable state' },
        text: {
          pt: 'Cada entrega e cada tentativa ficam no PostgreSQL. Se o processo morrer, o que não foi concluído continua pendente.',
          en: 'Every delivery and attempt is kept in PostgreSQL. If the process dies, unfinished work stays pending.',
        },
      },
      {
        title: { pt: 'Concorrência', en: 'Concurrency' },
        text: {
          pt: 'Um lock por linha, com SELECT FOR UPDATE SKIP LOCKED, impede que dois processos enviem a mesma entrega ao mesmo tempo.',
          en: 'A row lock, with SELECT FOR UPDATE SKIP LOCKED, keeps two processes from sending the same delivery at once.',
        },
      },
      {
        title: { pt: 'Observabilidade', en: 'Observability' },
        text: {
          pt: 'Métricas no Prometheus e dashboards no Grafana mostram envios, fila, tentativas, erros e uso de memória e CPU.',
          en: 'Prometheus metrics and Grafana dashboards show sends, queue size, retries, errors and memory and CPU usage.',
        },
      },
      {
        title: { pt: 'Teste de carga', en: 'Load testing' },
        text: {
          pt: 'Um endpoint HTTP cria campanhas fictícias, com uma taxa de falhas proposital para exercitar os retries.',
          en: 'An HTTP endpoint creates made-up campaigns, with a deliberate failure rate to exercise the retries.',
        },
      },
      {
        title: { pt: 'Limites', en: 'Limits' },
        text: {
          pt: 'A entrega é at-least-once: uma queda entre o envio e o commit repete a mensagem. O ambiente é só para uso local.',
          en: 'Delivery is at least once: a crash between sending and committing repeats the message. The setup is for local use only.',
        },
      },
    ],
    tags: ['Go', 'PostgreSQL', 'Prometheus', 'Grafana', 'Docker Compose'],
  },
  {
    title: 'Beedle Deals',
    repo: 'beedle-deals',
    description: {
      pt: 'Bot que transforma uma oferta, recebida por API REST, em uma mensagem pronta nos canais do Discord. A IA escreve o texto e ofertas repetidas são barradas.',
      en: 'A bot that turns a deal, received through a REST API, into a ready message in Discord channels. AI writes the copy and repeated deals are blocked.',
    },
    details: [
      {
        title: { pt: 'Fluxo', en: 'Flow' },
        text: {
          pt: 'Uma requisição envia o produto, o preço e o link de afiliado. O bot publica um embed com título, descrição e imagem.',
          en: 'One request sends the product, the price and the affiliate link. The bot posts an embed with a title, description and image.',
        },
      },
      {
        title: { pt: 'IA generativa', en: 'Generative AI' },
        text: {
          pt: 'A Claude API padroniza o nome do produto, para reconhecê-lo em anúncios diferentes, e escreve o texto uma única vez por produto.',
          en: 'The Claude API normalizes the product name, to recognize it across listings, and writes the copy only once per product.',
        },
      },
      {
        title: { pt: 'Sem repetição', en: 'No repeats' },
        text: {
          pt: 'A mesma oferta, na mesma loja e pelo mesmo preço, é recusada com o status 409.',
          en: 'The same deal, from the same store at the same price, is refused with a 409 status.',
        },
      },
      {
        title: { pt: 'Arquitetura', en: 'Architecture' },
        text: {
          pt: 'Hexagonal (Ports and Adapters): o domínio não conhece o Discord, o banco de dados nem o provedor de IA.',
          en: 'Hexagonal (ports and adapters): the domain knows nothing about Discord, the database or the AI provider.',
        },
      },
      {
        title: { pt: 'Base técnica', en: 'Under the hood' },
        text: {
          pt: 'Java 17, Spring Boot, PostgreSQL com migrações Flyway, endpoint protegido por API key e documentação OpenAPI.',
          en: 'Java 17, Spring Boot, PostgreSQL with Flyway migrations, an endpoint protected by an API key and OpenAPI docs.',
        },
      },
      {
        title: { pt: 'Execução', en: 'Running it' },
        text: {
          pt: 'Sobe com Docker Compose. Os canais que recebem as ofertas são cadastrados por slash command no Discord.',
          en: 'Starts with Docker Compose. Channels that receive deals are registered through a Discord slash command.',
        },
      },
    ],
    tags: ['Java', 'Spring Boot', { pt: 'API REST', en: 'REST API' }, 'Discord', 'Docker'],
  },
  {
    title: 'aarch64-demo',
    repo: 'aarch64-demo',
    description: {
      pt: 'Bootloader próprio e o começo de um kernel para ARM64, escritos em Zig. O boot é levemente inspirado no do Linux.',
      en: 'A custom bootloader and the beginnings of a kernel for ARM64, written in Zig. The boot process is loosely inspired by Linux.',
    },
    details: [
      {
        title: 'Boot',
        text: {
          pt: 'Como no Linux, o kernel fica na pasta /boot. Um bootloader próprio, sem GRUB, lê esse arquivo ELF, carrega na memória e passa o controle para ele.',
          en: 'As in Linux, the kernel lives in the /boot folder. A custom bootloader, no GRUB, reads that ELF file, loads it into memory and hands control to it.',
        },
      },
      {
        title: { pt: 'Disco e arquivos', en: 'Disk and files' },
        text: {
          pt: 'O bootloader tem o próprio driver virtio-blk para ler o disco e interpreta o ext2 para encontrar o arquivo do kernel pelo caminho.',
          en: 'The bootloader has its own virtio-blk driver to read the disk and parses ext2 to find the kernel file by its path.',
        },
      },
      {
        title: { pt: 'Memória', en: 'Memory' },
        text: {
          pt: 'Com a MMU ativa, o kernel roda em endereços altos (higher half), com tabelas de página próprias. Um alocador buddy gerencia as páginas físicas, base do primeiro heap.',
          en: 'With the MMU on, the kernel runs at high addresses (higher half), with its own page tables. A buddy allocator manages physical pages, the base of a first heap.',
        },
      },
      {
        title: 'Hardware',
        text: {
          pt: 'A Device Tree informa quanta memória a máquina tem. Falhas caem em tratadores de exceção, e as mensagens do sistema saem pela porta serial (UART).',
          en: 'The Device Tree tells how much memory the machine has. Faults land in exception handlers, and system messages go out through the serial port (UART).',
        },
      },
      {
        title: { pt: 'Próximos passos', en: 'Next steps' },
        text: {
          pt: 'Primeiro, interrupções e timer. Depois, um heap melhor, multitarefa e programas em userspace, até chegar à meta final: um shell simples.',
          en: 'First, interrupts and a timer. Then a better heap, multitasking and user space programs, up to the final goal: a simple shell.',
        },
      },
      {
        title: { pt: 'Como testar', en: 'Trying it' },
        text: {
          pt: 'Um make compila tudo e monta o disco ext2 com o kernel dentro; make run inicia no QEMU. Não exige hardware dedicado.',
          en: 'One make builds everything and creates the ext2 disk with the kernel inside; make run boots it in QEMU. No dedicated hardware needed.',
        },
      },
    ],
    tags: ['Zig', 'Assembly', 'AArch64', 'ELF', 'ext2', 'VirtIO', 'QEMU'],
  },
]
