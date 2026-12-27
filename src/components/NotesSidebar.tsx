import type { RefObject } from 'react'
import { iconButton, link } from '@/lib/styles'
import Icon from './Icon'
import NoteList from './NoteList'

type NotesSidebarProps = {
  dark: boolean
  onToggleTheme: () => void
  onGoHome: () => void
  query: string
  onQueryChange: (value: string) => void
  searchInputRef: RefObject<HTMLInputElement | null>
  selected: number
  onSelect: (index: number) => void
  showAll: boolean
  onToggleShowAll: () => void
  mobileNotes: boolean
  onToggleMobileNotes: () => void
  onClearSearch: () => void
}

export default function NotesSidebar({
  dark,
  onToggleTheme,
  onGoHome,
  query,
  onQueryChange,
  searchInputRef,
  selected,
  onSelect,
  showAll,
  onToggleShowAll,
  mobileNotes,
  onToggleMobileNotes,
  onClearSearch,
}: NotesSidebarProps) {
  return (
    <aside
      aria-label="Notebook"
      className="min-w-0 md:sticky md:top-8 md:max-h-[calc(100dvh-4rem)] md:overflow-auto md:px-1 md:-mx-1"
    >
      <div className="flex items-center justify-between md:block">
        <button
          type="button"
          onClick={onGoHome}
          className={`flex min-h-11 cursor-pointer items-center text-[30px] leading-none ${link}`}
        >
          In0cent01
        </button>
        <button
          type="button"
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={dark}
          onClick={onToggleTheme}
          className={`${iconButton} -ml-2 text-muted md:mt-1.5 md:mb-2`}
        >
          <Icon name={dark ? 'moon' : 'sun'} className="size-[22px]" />
        </button>
      </div>
      <div role="search" className="relative mt-2 max-w-[224px]">
        <Icon
          name="search"
          className="pointer-events-none absolute top-1/2 left-2 size-[19px] -translate-y-1/2 text-muted"
        />
        <input
          type="search"
          ref={searchInputRef}
          aria-label="Search notes"
          placeholder="Search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="h-11 w-full rounded-sm border border-line bg-transparent pr-2 pl-[34px] text-base placeholder:text-muted md:h-8"
        />
      </div>
      <NoteList
        query={query}
        selected={selected}
        onSelect={onSelect}
        showAll={showAll}
        onToggleShowAll={onToggleShowAll}
        mobileNotes={mobileNotes}
        onToggleMobileNotes={onToggleMobileNotes}
        onClearSearch={onClearSearch}
      />
    </aside>
  )
}
