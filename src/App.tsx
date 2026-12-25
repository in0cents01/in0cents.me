import { useEffect, useRef, useState } from 'react'

// TODO: replace these sample notes with my own writing
const notes = [
  { title: 'Friendly: Social network for my friends', body: 'Most social apps are built to help you meet more people. Friendly is an experiment in doing the opposite: making it easier to keep up with the people you already know.' },
  { title: 'Bicycle Trips', body: 'A small log of the places I’ve been on two wheels. The best part of a long ride is usually the bit I didn’t plan.' },
  { title: 'Verbose', body: 'A notebook for longer thoughts about software, collaboration, and the small details that make tools pleasant to use.' },
  { title: 'Bicycle Trip. Moscow → Minsk. 750 km', body: 'Seven hundred and fifty kilometers of quiet roads, small towns, and questionable weather. I took fewer photos than expected and remembered more than I thought I would.' },
  { title: 'Digital Epidemic', body: 'A few observations on how ideas move across the internet, and what changes when passing something along takes less effort than thinking about it.' },
  { title: 'What I’m working on', body: 'A running list of independent projects and the ideas that keep finding their way back onto my desk.' },
  { title: 'The small web', body: 'Personal websites are a refreshing place to spend time. Nobody has to agree on what they should look like, and that’s part of the fun.' },
  { title: 'On collaboration', body: 'The best projects I’ve worked on started with a conversation, not a roadmap.' },
  { title: 'A tiny reading list', body: 'A place to collect writing I want to return to, rather than letting it disappear into a folder of bookmarks.' },
  { title: 'Notes on making things', body: 'Make one small thing work well before you make it bigger. It’s simple advice that I keep having to relearn.' },
  { title: 'A weekend in the woods', body: 'Two days offline, a slow walk, and a reminder that not everything needs documenting.' },
  { title: 'My everyday tools', body: 'A text editor, a terminal, a browser, and a sheet of paper. The paper still wins for sketching an idea.' },
  { title: 'Software with a point of view', body: 'Some of my favorite tools do less than their competitors, but do it in a way I can understand and trust.' },
  { title: 'Things I learned this year', body: 'Most lessons took more than one try. The useful ones made me curious enough to try again.' },
  { title: 'Now', body: 'Writing small programs, going on longer rides, and making time to catch up with friends.' },
]

// TODO: reaction counts are fake numbers
const reactions = [
  { icon: '👍', label: 'Thumbs up', count: 3 },
  { icon: '😄', label: 'Smile', count: 1 },
  { icon: '🎉', label: 'Celebrate', count: 1 },
  { icon: '❤️', label: 'Heart', count: 12 },
  { icon: '🚀', label: 'Rocket', count: 2 },
  { icon: '👀', label: 'Eyes', count: 3 },
]

// TODO: sample comments, remove or connect a real comment service
const comments = [
  { name: 'mira', initials: 'M', date: '2025-12-04', displayDate: 'Dec 4', body: 'Always glad to find another little corner of the web like this.', color: 'bg-[#4e6053]' },
  { name: 'justarizzz', initials: 'J', date: '2026-07-02', displayDate: 'Jul 2', body: 'Love the simplicity of this site. The bicycle notes were a great read!', color: 'bg-[#3c516b]' },
]

const link = 'text-accent font-bold hover:underline underline-offset-4'
const iconButton = 'inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded hover:bg-soft'

const paths = {
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" /></>,
  moon: <path d="M20.5 15.5A9 9 0 0 1 8.5 3.5a9 9 0 1 0 12 12Z" />,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
  external: <path d="M13 4h7v7m0-7-9 9m8 0v6H5V5h6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  graph: <><path d="m6 5 6 7m6-8-6 8m0 0 5 6m-5-6-7 6m7-6v9" /><circle cx="6" cy="5" r="1.6" /><circle cx="18" cy="4" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="5" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" /><circle cx="12" cy="21" r="1.6" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  smile: <><circle cx="12" cy="12" r="9" /><path d="M8 14a4.5 4.5 0 0 0 8 0M9 9h.01M15 9h.01" /></>,
}

function Icon({ name, className = 'size-5' }: { name: keyof typeof paths; className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>{paths[name]}</svg>
}

function Portrait() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="relative size-40 overflow-hidden rounded-full bg-soft sm:size-[200px]">
      <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-4xl font-bold text-accent">TS</div>
      {!failed && <img src="./portrait.webp" alt="Portrait of That Sothoun" width="200" height="200" fetchPriority="high" onError={() => setFailed(true)} className="relative size-full object-cover" />}
    </div>
  )
}

// TODO: graph only has 2 fixed nodes, add more notes
function Graph({ selected, onSelect, expanded = false }: { selected: number; onSelect: (index: number) => void; expanded?: boolean }) {
  return (
    <div className={`relative ${expanded ? 'h-[min(55vh,420px)]' : 'h-[250px]'}`}>
      <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M42 67 L70 52" stroke="var(--color-line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      {[{ title: 'That Sothoun', index: -1, position: 'left-[70%] top-[52%]' }, { title: 'Verbose', index: 2, position: 'left-[42%] top-[67%]' }].map((node) => (
        <button key={node.index} type="button" onClick={() => onSelect(node.index)} aria-current={selected === node.index ? 'page' : undefined} className={`group absolute flex min-h-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded px-2 font-sans text-[12px] leading-4 text-muted ${node.position}`}>
          <span className="absolute bottom-[calc(50%+2px)] whitespace-nowrap group-hover:underline">{node.title}</span>
          <span className={`size-2 rounded-full border border-surface ${selected === node.index ? 'bg-accent' : 'bg-node'}`} />
        </button>
      ))}
    </div>
  )
}

function Discussion() {
  const [votes, setVotes] = useState<string[]>([])
  const [newest, setNewest] = useState(true)
  const firstReaction = useRef<HTMLButtonElement>(null)
  return (
    <section aria-label="Sample discussion" className="mt-8 border-t border-line pt-8 font-sans text-sm">
      <div className="text-center">
        <p aria-live="polite" className="text-base font-semibold">{reactions.reduce((total, reaction) => total + reaction.count, votes.length)} reactions</p>
        <div className="flex flex-wrap items-center justify-center gap-x-2">
          <button type="button" aria-label="Choose a reaction" onClick={() => firstReaction.current?.focus()} className="group flex min-h-11 cursor-pointer items-center rounded-full">
            <span className="flex h-[26px] items-center rounded-full border border-line px-1 text-muted group-hover:bg-soft"><Icon name="smile" className="size-4" /></span>
          </button>
          {reactions.map(({ icon, label, count }, index) => {
            const voted = votes.includes(label)
            return (
              <button key={label} ref={index === 0 ? firstReaction : undefined} type="button" aria-label={`${label}, ${count + Number(voted)} reactions`} aria-pressed={voted} onClick={() => setVotes((current) => current.includes(label) ? current.filter((item) => item !== label) : [...current, label])} className="group flex min-h-11 cursor-pointer items-center rounded-full">
                <span className={`inline-flex h-[26px] min-w-[39px] items-center justify-center gap-1 rounded-full border px-1.5 text-[12px] tabular-nums group-hover:bg-soft ${voted ? 'border-accent bg-soft text-accent' : 'border-line text-muted'}`} aria-hidden="true">{icon} {count + Number(voted)}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3">
        <p id="comments" className="scroll-mt-6"><span className="text-base font-semibold underline">{comments.length} comments</span><span className="ml-2 text-muted">· <i>sample discussion</i></span></p>
        <div className="flex" role="group" aria-label="Comment order">
          {['Oldest', 'Newest'].map((order) => {
            const active = newest === (order === 'Newest')
            return <button key={order} type="button" aria-pressed={active} onClick={() => setNewest(order === 'Newest')} className="group flex min-h-11 cursor-pointer items-center rounded-md"><span className={`rounded-md border px-3 py-1 ${active ? 'border-node bg-surface font-semibold' : 'border-transparent bg-soft text-muted group-hover:border-node'}`}>{order}</span></button>
          })}
        </div>
      </div>
      <div className="mt-4 grid gap-3">
        {(newest ? [...comments].reverse() : comments).map((comment) => (
          <article key={comment.name} className="rounded-md border border-line bg-panel px-4 py-2">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className={`grid size-8 place-items-center rounded-full font-bold text-white ${comment.color}`}>{comment.initials}</span>
              <span className="font-semibold">{comment.name}</span>
              <time className="text-muted" dateTime={comment.date}>{comment.displayDate}</time>
            </div>
            <p className="pt-2 pb-1 pl-10">{comment.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [dark, setDark] = useState(false)
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [mobileNotes, setMobileNotes] = useState(false)
  const [more, setMore] = useState(false)
  const [selected, setSelected] = useState(-1)
  const main = useRef<HTMLElement>(null)
  const notebook = useRef<HTMLInputElement>(null)
  const graphDialog = useRef<HTMLDialogElement>(null)
  const shouldFocus = useRef(false)
  const isHome = selected === -1
  const note = notes[selected]
  const title = note?.title ?? 'That Sothoun'
  const searching = query.trim().length > 0
  const filtered = notes.map((entry, index) => ({ ...entry, index })).filter((entry) => `${entry.title} ${entry.body}`.toLowerCase().includes(query.trim().toLowerCase()))
  // TODO: all notes show the same date (Sep 14, 2026), give each note its own
  const visibleNotes = showAll || searching ? filtered : filtered.slice(0, 5)

  useEffect(() => {
    document.title = isHome ? 'In0cent01' : `${title} — That Sothoun`
    if (shouldFocus.current) {
      main.current?.focus({ preventScroll: true })
      main.current?.scrollIntoView({ block: 'start' })
      shouldFocus.current = false
    }
  }, [isHome, title])

  function select(index: number) {
    setMobileNotes(false)
    if (selected === index) {
      main.current?.focus({ preventScroll: true })
      main.current?.scrollIntoView({ block: 'start' })
    } else {
      shouldFocus.current = true
      setSelected(index)
    }
  }

  function openNotebook() {
    setShowAll(true)
    setMobileNotes(true)
    notebook.current?.focus()
  }

  // TODO: check links; Telegram label still says in0cents.me
  const contacts = [
    { title: 'Telegram', address: 'in0cents.me', href: 'https://t.me/thatsothoun', icon: <span className="text-telegram" aria-hidden="true">{'\uf1d8'}</span> },
    { title: 'Email', address: 'in0cent01', href: 'mailto:thatsothounctrl01@gmail.com', icon: <svg aria-hidden="true" className="size-3.5" viewBox="0 0 16 16" fill="none" strokeWidth="2.6"><path stroke="#4285f4" d="M2 13V5" /><path stroke="#34a853" d="M14 13V5" /><path stroke="#ea4335" d="m2 4 6 5 6-5" /></svg> },
    { title: 'GitHub', address: 'in0cent01', href: 'https://github.com/in0cents01', icon: <span aria-hidden="true">{'\uf09b'}</span> },
  ]

  return (
    <div data-theme={dark ? 'dark' : 'light'} className="min-h-screen bg-surface text-ink">
      <a href="#main" className={`sr-only z-10 bg-panel p-3 focus:not-sr-only focus:absolute ${link}`}>Skip to content</a>
      <div className="mx-auto grid max-w-[90rem] items-start gap-x-7 gap-y-8 px-5 pt-7 pb-14 sm:px-8 md:grid-cols-[minmax(170px,0.29fr)_minmax(0,1fr)] md:pt-16 lg:gap-x-9 xl:grid-cols-[minmax(180px,256px)_minmax(0,1fr)_minmax(206px,256px)] xl:pt-[92px] min-[1540px]:px-0">
        <aside aria-label="Notebook" className="min-w-0 md:sticky md:top-8 md:max-h-[calc(100dvh-4rem)] md:overflow-auto md:px-1 md:-mx-1">
          <div className="flex items-center justify-between md:block">
            <button type="button" onClick={() => select(-1)} className={`flex min-h-11 cursor-pointer items-center text-[30px] leading-none ${link}`}>In0cent01</button>
            <button type="button" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={dark} onClick={() => setDark(!dark)} className={`${iconButton} -ml-2 text-muted md:mt-1.5 md:mb-2`}><Icon name={dark ? 'moon' : 'sun'} className="size-[22px]" /></button>
          </div>
          <div role="search" className="relative mt-2 max-w-[224px]">
            <Icon name="search" className="pointer-events-none absolute top-1/2 left-2 size-[19px] -translate-y-1/2 text-muted" />
            <input type="search" ref={notebook} aria-label="Search notes" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} className="h-11 w-full rounded-sm border border-line bg-transparent pr-2 pl-[34px] text-base placeholder:text-muted md:h-8" />
          </div>
          <nav aria-label="Notes" className="mt-1.5 md:mt-6">
            <h2 className="hidden font-bold md:block">{searching ? 'Search results' : 'Random'}</h2>
            <button type="button" aria-expanded={mobileNotes || searching} aria-controls="note-list" onClick={() => searching ? setQuery('') : setMobileNotes(!mobileNotes)} className="flex min-h-11 cursor-pointer items-center gap-2 font-bold md:hidden">{searching ? 'Search results' : 'Random notes'} <Icon name={searching ? 'close' : 'chevron'} className={`size-4 ${!searching && mobileNotes ? 'rotate-180' : ''}`} /></button>
            <div id="note-list" className={`${mobileNotes || searching ? 'block' : 'hidden'} md:block`}>
              {searching && <p className="mt-2 text-sm text-muted" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'note' : 'notes'} found</p>}
              <ul className="mt-3 space-y-1.5">
                {visibleNotes.map((entry) => (
                  <li key={entry.title}>
                    <button type="button" onClick={() => select(entry.index)} aria-current={selected === entry.index ? 'page' : undefined} className="block min-h-11 w-full cursor-pointer rounded text-left leading-[1.6] group">
                      <span className={`block font-bold text-accent group-hover:underline ${selected === entry.index ? 'underline' : ''}`}>{entry.title}</span>
                      <time dateTime="2026-09-14" className="block text-muted">Sep 14, 2026</time>
                    </button>
                  </li>
                ))}
              </ul>
              {!searching && <button type="button" aria-expanded={showAll} onClick={() => setShowAll(!showAll)} className={`mt-2 min-h-11 cursor-pointer ${link}`}>{showAll ? 'Show fewer ↑' : `See ${notes.length - 5} more →`}</button>}
            </div>
          </nav>
        </aside>

        <main id="main" ref={main} tabIndex={-1} className="min-w-0 scroll-mt-6 outline-none">
          <article>
            <p className="pt-0.5 text-muted"><time dateTime={isHome ? '2025-11-29' : '2026-09-14'}>{isHome ? 'Nov 29, 2025' : 'Sep 14, 2026'}</time>, 1 min read</p>
            <nav aria-label="Notebook navigation" className="mt-2 flex flex-wrap items-center gap-x-2.5">
              <button type="button" onClick={() => select(selected === -1 ? notes.length - 1 : selected - 1)} className={`min-h-11 cursor-pointer ${link}`}>{'≪ prev'}</button>
              <span aria-hidden="true" className="text-muted">|</span>
              <button type="button" aria-label="Webring: browse all notes" onClick={openNotebook} className={`min-h-11 cursor-pointer ${link}`}>webring</button>
              <span aria-hidden="true" className="text-muted">|</span>
              <button type="button" onClick={() => select(selected === notes.length - 1 ? -1 : selected + 1)} className={`min-h-11 cursor-pointer ${link}`}>{'next ≫'}</button>
            </nav>
            {isHome && <div className="mt-5 mb-9 sm:mt-6"><Portrait /></div>}
            <h1 id="profile" className={`${isHome ? '' : 'mt-6'} scroll-mt-6 text-[32px] leading-tight font-bold`}>{title}</h1>
            {isHome ? (
              <>
                <p className="mt-4 leading-[1.6] text-muted">
                  My passion is networking with people. I like to work on collaborative projects, meet new people, chat and share knowledge. I make money with programming, but I have other interests too. Anyways, on that website you can find some random notes you never asked for.{' '}
                  <button type="button" aria-expanded={more} aria-controls="more-about" onClick={() => setMore(!more)} className={`cursor-pointer rounded-sm bg-soft ${link}`}>{more ? 'Less info ↑' : 'More useless info…'}</button>
                </p>
                <p id="more-about" hidden={!more} className="mt-3 text-muted">Outside of programming, I like riding bicycles, making small things for the web, and sharing what I learn along the way.</p>
                <section id="contacts" className="mt-7 scroll-mt-6">
                  <h2 className="text-2xl leading-tight font-bold">Contacts</h2>
                  <ul className="mt-3">
                    {contacts.map((contact) => (
                      <li key={contact.title}>
                        <a href={contact.href} className={`inline-flex min-h-11 items-center gap-2 rounded md:min-h-[26px] ${link}`}>
                          <span className="inline-flex w-3.5 justify-center text-ink">{contact.icon}</span>
                          <span><span className="text-muted">{contact.title}: </span>{contact.address}<Icon name="external" className="ml-0.5 inline size-2.5 align-baseline" /></span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
                <Discussion />
              </>
            ) : (
              <>
                <p className="mt-4 max-w-[70ch] leading-[1.6] text-muted">{note.body}</p>
                <button type="button" onClick={() => select(-1)} className={`mt-5 min-h-11 cursor-pointer ${link}`}>← Back to profile</button>
              </>
            )}
          </article>
        </main>

        <aside aria-label="Page tools" className="min-w-0 md:col-start-2 xl:sticky xl:top-8 xl:col-start-3">
          <h2 className="font-bold">Graph View</h2>
          <div className="relative mt-1.5 max-w-sm rounded border border-line">
            <Graph selected={selected} onSelect={select} />
            <button type="button" aria-label="Expand graph" aria-haspopup="dialog" onClick={() => graphDialog.current?.showModal()} className={`${iconButton} absolute top-0 right-0 text-muted`}><Icon name="graph" className="size-[18px]" /></button>
          </div>
          <details open className="group mt-4">
            <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded font-bold [&::-webkit-details-marker]:hidden">Table of Contents <Icon name="chevron" className="size-5 text-muted group-open:rotate-0 -rotate-90 motion-safe:transition-transform" /></summary>
            <nav aria-label="Table of contents" className="grid justify-items-start text-muted">
              <a href="#profile" className="flex min-h-11 items-center rounded hover:text-accent hover:underline md:min-h-[26px]">{title}</a>
              {isHome && <a href="#contacts" className="ml-4 flex min-h-11 items-center rounded hover:text-accent hover:underline md:min-h-[26px]">Contacts</a>}
            </nav>
          </details>
        </aside>
      </div>
      <dialog ref={graphDialog} aria-labelledby="graph-title" className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,640px)] max-w-none rounded-lg border border-line bg-surface p-4 text-ink backdrop:bg-black/50 sm:p-5">
        <div className="mb-2 flex items-center justify-between">
          <h2 id="graph-title" className="text-xl font-bold">Graph View</h2>
          <form method="dialog"><button type="submit" aria-label="Close graph" className={iconButton}><Icon name="close" /></button></form>
        </div>
        <div className="rounded border border-line"><Graph selected={selected} expanded onSelect={(index) => { graphDialog.current?.close(); select(index) }} /></div>
      </dialog>
    </div>
  )
}