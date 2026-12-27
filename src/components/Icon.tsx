const paths = {
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </>
  ),
  moon: <path d="M20.5 15.5A9 9 0 0 1 8.5 3.5a9 9 0 1 0 12 12Z" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  external: <path d="M13 4h7v7m0-7-9 9m8 0v6H5V5h6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  graph: (
    <>
      <path d="m6 5 6 7m6-8-6 8m0 0 5 6m-5-6-7 6m7-6v9" />
      <circle cx="6" cy="5" r="1.6" />
      <circle cx="18" cy="4" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="5" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
      <circle cx="12" cy="21" r="1.6" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  smile: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14a4.5 4.5 0 0 0 8 0M9 9h.01M15 9h.01" />
    </>
  ),
}

export type IconName = keyof typeof paths

type IconProps = {
  name: IconName
  className?: string
}

export default function Icon({ name, className = 'size-5' }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  )
}
