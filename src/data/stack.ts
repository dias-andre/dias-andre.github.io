import {
  siDocker, siGit, siGithubactions, siGo, siGooglecloud, siLinux, siMongodb, siNextdotjs, siOpenjdk,
  siPostgresql, siReact, siRust, siShadcnui, siSpringboot, siTailwindcss, siTypescript, siZig,
} from 'simple-icons'

// Line icons for concepts and for brands that simple-icons does not include.
const database = 'M4 6c0-4 16-4 16 0v12c0 4-16 4-16 0V6c0 4 16 4 16 0M4 12c0 4 16 4 16 0'
const cloud = 'M7 19a5 5 0 0 1-.5-10A6 6 0 0 1 18 10a4.5 4.5 0 0 1 0 9H7Z'
const braces = 'M9 4H7v6l-3 2 3 2v6h2M15 4h2v6l3 2-3 2v6h-2'
const pipeline = 'M3 6h5v5H3zM16 6h5v5h-5zM9.5 16h5v5h-5zM8 8.5h8M5.5 11v7.5h4M18.5 11v7.5h-4'

type Item = { name: string; path: string; line?: boolean }

export const stack: { group: string; studying?: boolean; items: Item[] }[] = [
  {
    group: 'Linguagens',
    items: [
      { name: 'Java', path: siOpenjdk.path },
      { name: 'Go', path: siGo.path },
      { name: 'SQL', path: database, line: true },
      { name: 'Zig', path: siZig.path },
    ],
  },
  {
    group: 'Back-end',
    items: [
      { name: 'Spring Boot', path: siSpringboot.path },
      { name: 'APIs REST', path: braces, line: true },
      { name: 'PostgreSQL', path: siPostgresql.path },
      { name: 'MongoDB', path: siMongodb.path },
    ],
  },
  {
    group: 'Front-end',
    items: [
      { name: 'React', path: siReact.path },
      { name: 'Next.js', path: siNextdotjs.path },
      { name: 'TypeScript', path: siTypescript.path },
      { name: 'Tailwind CSS', path: siTailwindcss.path },
      { name: 'shadcn/ui', path: siShadcnui.path },
    ],
  },
  {
    group: 'Infra',
    items: [
      { name: 'Linux', path: siLinux.path },
      { name: 'Docker', path: siDocker.path },
      { name: 'AWS', path: cloud, line: true },
      { name: 'GitHub Actions', path: siGithubactions.path },
      { name: 'Git', path: siGit.path },
    ],
  },
  {
    group: 'Estudando',
    studying: true,
    items: [
      { name: 'Engenharia de Dados', path: pipeline, line: true },
      { name: 'Rust', path: siRust.path },
      { name: 'Google Cloud', path: siGooglecloud.path },
      { name: 'Azure', path: cloud, line: true },
    ],
  },
]
