import { notes, type NoteEntry } from '@/data/notes'
import { noteDate } from '@/data/site'
import { link } from '@/lib/styles'
import Icon from './Icon'

type NoteListProps = {
  query: string
  selected: number
  onSelect: (index: number) => void
  showAll: boolean
  onToggleShowAll: () => void
  mobileNotes: boolean
  onToggleMobileNotes: () => void
  onClearSearch: () => void
}

export default function NoteList({
  query,
  selected,
  onSelect,
  showAll,
  onToggleShowAll,
  mobileNotes,
  onToggleMobileNotes,
  onClearSearch,
}: NoteListProps) {
  const normalizedQuery = query.trim().toLowerCase()
  const searching = normalizedQuery.length > 0
  const filtered: NoteEntry[] = notes
    .map((note, index) => ({ ...note, index }))
    .filter((entry) => `${entry.title} ${entry.body}`.toLowerCase().includes(normalizedQuery))
  const visibleNotes = showAll || searching ? filtered : filtered.slice(0, 5)

  return (
    <nav aria-label="Notes" className="mt-1.5 md:mt-6">
      <h2 className="hidden font-bold md:block">{searching ? 'Search results' : 'Random'}</h2>
      <button
        type="button"
        aria-expanded={mobileNotes || searching}
        aria-controls="note-list"
        onClick={() => (searching ? onClearSearch() : onToggleMobileNotes())}
        className="flex min-h-11 cursor-pointer items-center gap-2 font-bold md:hidden"
      >
        {searching ? 'Search results' : 'Random notes'}{' '}
        <Icon
          name={searching ? 'close' : 'chevron'}
          className={`size-4 ${!searching && mobileNotes ? 'rotate-180' : ''}`}
        />
      </button>
      <div id="note-list" className={`${mobileNotes || searching ? 'block' : 'hidden'} md:block`}>
        {searching && (
          <p className="mt-2 text-sm text-muted" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'note' : 'notes'} found
          </p>
        )}
        <ul className="mt-3 space-y-1.5">
          {visibleNotes.map((entry) => (
            <li key={entry.title}>
              <button
                type="button"
                onClick={() => onSelect(entry.index)}
                aria-current={selected === entry.index ? 'page' : undefined}
                className="group block min-h-11 w-full cursor-pointer rounded text-left leading-[1.6]"
              >
                <span
                  className={`block font-bold text-accent group-hover:underline ${selected === entry.index ? 'underline' : ''}`}
                >
                  {entry.title}
                </span>
                <time dateTime={noteDate.dateTime} className="block text-muted">
                  {noteDate.label}
                </time>
              </button>
            </li>
          ))}
        </ul>
        {!searching && (
          <button
            type="button"
            aria-expanded={showAll}
            onClick={onToggleShowAll}
            className={`mt-2 min-h-11 cursor-pointer ${link}`}
          >
            {showAll ? 'Show fewer ↑' : `See ${notes.length - 5} more →`}
          </button>
        )}
      </div>
    </nav>
  )
}
