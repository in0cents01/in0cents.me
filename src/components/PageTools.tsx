import { iconButton } from '@/lib/styles'
import Icon from './Icon'
import NoteGraph from './NoteGraph'

type PageToolsProps = {
  selected: number
  onSelect: (index: number) => void
  title: string
  isHome: boolean
  onExpandGraph: () => void
}

export default function PageTools({
  selected,
  onSelect,
  title,
  isHome,
  onExpandGraph,
}: PageToolsProps) {
  return (
    <aside
      aria-label="Page tools"
      className="min-w-0 md:col-start-2 xl:sticky xl:top-8 xl:col-start-3"
    >
      <h2 className="font-bold">Graph View</h2>
      <div className="relative mt-1.5 max-w-sm rounded border border-line">
        <NoteGraph selected={selected} onSelect={onSelect} />
        <button
          type="button"
          aria-label="Expand graph"
          aria-haspopup="dialog"
          onClick={onExpandGraph}
          className={`${iconButton} absolute top-0 right-0 text-muted`}
        >
          <Icon name="graph" className="size-[18px]" />
        </button>
      </div>
      <details open className="group mt-4">
        <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded font-bold [&::-webkit-details-marker]:hidden">
          Table of Contents{' '}
          <Icon
            name="chevron"
            className="size-5 text-muted group-open:rotate-0 -rotate-90 motion-safe:transition-transform"
          />
        </summary>
        <nav aria-label="Table of contents" className="grid justify-items-start text-muted">
          <a
            href="#profile"
            className="flex min-h-11 items-center rounded hover:text-accent hover:underline md:min-h-[26px]"
          >
            {title}
          </a>
          {isHome && (
            <a
              href="#contacts"
              className="ml-4 flex min-h-11 items-center rounded hover:text-accent hover:underline md:min-h-[26px]"
            >
              Contacts
            </a>
          )}
        </nav>
      </details>
    </aside>
  )
}
