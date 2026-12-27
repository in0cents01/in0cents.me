import { useEffect, useRef, useState } from 'react'
import ArticleView from '@/components/ArticleView'
import GraphDialog from '@/components/GraphDialog'
import NotesSidebar from '@/components/NotesSidebar'
import PageTools from '@/components/PageTools'
import { notes } from '@/data/notes'
import { useTheme } from '@/hooks/useTheme'
import { link } from '@/lib/styles'

export default function App() {
  const { dark, toggleTheme } = useTheme()
  const [selected, setSelected] = useState(-1)
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [mobileNotes, setMobileNotes] = useState(false)
  const [more, setMore] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const notebookRef = useRef<HTMLInputElement>(null)
  const graphDialogRef = useRef<HTMLDialogElement>(null)
  const shouldFocus = useRef(false)

  const isHome = selected === -1
  const note = isHome ? undefined : notes[selected]
  const title = note?.title ?? 'That Sothoun'

  useEffect(() => {
    document.title = isHome ? 'In0cent01' : `${title} — That Sothoun`
    if (shouldFocus.current) {
      mainRef.current?.focus({ preventScroll: true })
      mainRef.current?.scrollIntoView({ block: 'start' })
      shouldFocus.current = false
    }
  }, [isHome, title])

  function select(index: number) {
    setMobileNotes(false)
    if (selected === index) {
      mainRef.current?.focus({ preventScroll: true })
      mainRef.current?.scrollIntoView({ block: 'start' })
    } else {
      shouldFocus.current = true
      setSelected(index)
    }
  }

  function selectPrevious() {
    select(selected === -1 ? notes.length - 1 : selected - 1)
  }

  function selectNext() {
    select(selected === notes.length - 1 ? -1 : selected + 1)
  }

  function openNotebook() {
    setShowAll(true)
    setMobileNotes(true)
    notebookRef.current?.focus()
  }

  return (
    <div className="min-h-screen bg-surface text-ink">
      <a
        href="#main"
        className={`sr-only z-10 bg-panel p-3 focus:not-sr-only focus:absolute ${link}`}
      >
        Skip to content
      </a>
      <div className="mx-auto grid max-w-[90rem] items-start gap-x-7 gap-y-8 px-5 pt-7 pb-14 sm:px-8 md:grid-cols-[minmax(170px,0.29fr)_minmax(0,1fr)] md:pt-16 lg:gap-x-9 xl:grid-cols-[minmax(180px,256px)_minmax(0,1fr)_minmax(206px,256px)] xl:pt-[92px] min-[1540px]:px-0">
        <NotesSidebar
          dark={dark}
          onToggleTheme={toggleTheme}
          onGoHome={() => select(-1)}
          query={query}
          onQueryChange={setQuery}
          searchInputRef={notebookRef}
          selected={selected}
          onSelect={select}
          showAll={showAll}
          onToggleShowAll={() => setShowAll(!showAll)}
          mobileNotes={mobileNotes}
          onToggleMobileNotes={() => setMobileNotes(!mobileNotes)}
          onClearSearch={() => setQuery('')}
        />

        <main id="main" ref={mainRef} tabIndex={-1} className="min-w-0 scroll-mt-6 outline-none">
          <ArticleView
            title={title}
            isHome={isHome}
            note={note}
            more={more}
            onToggleMore={() => setMore(!more)}
            onPrev={selectPrevious}
            onNext={selectNext}
            onBrowseAll={openNotebook}
            onBackHome={() => select(-1)}
          />
        </main>

        <PageTools
          selected={selected}
          onSelect={select}
          title={title}
          isHome={isHome}
          onExpandGraph={() => graphDialogRef.current?.showModal()}
        />
      </div>
      <GraphDialog dialogRef={graphDialogRef} selected={selected} onSelect={select} />
    </div>
  )
}
