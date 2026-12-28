import type { Note } from '@/data/notes'
import { link } from '@/lib/styles'

type NoteViewProps = {
  note: Note
  onBackHome: () => void
}


export default function NoteView({ note, onBackHome }: NoteViewProps) {
  return (
    <>
      <h1 id="profile" className="mt-6 scroll-mt-6 text-[32px] leading-tight font-bold">
        {note.title}
      </h1>
      <p className="mt-4 max-w-[70ch] leading-[1.6] text-muted">{note.body}</p>
      {note.links && (
        <ul className="mt-4 space-y-2">
          {note.links.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noreferrer" className={link}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={onBackHome} className={`mt-5 min-h-11 cursor-pointer ${link}`}>
        ← Back to profile
      </button>
    </>
  )
}