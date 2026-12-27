import type { Note } from '@/data/notes'
import { homeDate, noteDate } from '@/data/site'
import { link } from '@/lib/styles'
import HomeView from './HomeView'
import NoteView from './NoteView'

type ArticleViewProps = {
  title: string
  isHome: boolean
  note?: Note
  more: boolean
  onToggleMore: () => void
  onPrev: () => void
  onNext: () => void
  onBrowseAll: () => void
  onBackHome: () => void
}

export default function ArticleView({
  title,
  isHome,
  note,
  more,
  onToggleMore,
  onPrev,
  onNext,
  onBrowseAll,
  onBackHome,
}: ArticleViewProps) {
  const date = isHome ? homeDate : noteDate

  return (
    <article>
      <p className="pt-0.5 text-muted">
        <time dateTime={date.dateTime}>{date.label}</time>, 1 min read
      </p>
      <nav aria-label="Notebook navigation" className="mt-2 flex flex-wrap items-center gap-x-2.5">
        <button type="button" onClick={onPrev} className={`min-h-11 cursor-pointer ${link}`}>
          {'≪ prev'}
        </button>
        <span aria-hidden="true" className="text-muted">
          |
        </span>
        <button
          type="button"
          aria-label="Webring: browse all notes"
          onClick={onBrowseAll}
          className={`min-h-11 cursor-pointer ${link}`}
        >
          webring
        </button>
        <span aria-hidden="true" className="text-muted">
          |
        </span>
        <button type="button" onClick={onNext} className={`min-h-11 cursor-pointer ${link}`}>
          {'next ≫'}
        </button>
      </nav>
      {isHome ? (
        <HomeView title={title} more={more} onToggleMore={onToggleMore} />
      ) : (
        note && <NoteView note={note} onBackHome={onBackHome} />
      )}
    </article>
  )
}
