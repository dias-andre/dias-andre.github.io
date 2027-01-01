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
