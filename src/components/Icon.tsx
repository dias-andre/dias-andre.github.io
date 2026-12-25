export function Icon({ path, line = false }: { path: string; line?: boolean }) {
  return (
    <svg className={line ? 'icon icon-line' : 'icon'} viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

export function Arrow() {
  return <Icon line path="M6 18 18 6M9 6h9v9" />
}
