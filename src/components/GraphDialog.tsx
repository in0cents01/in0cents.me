import type { RefObject } from 'react'
import { iconButton } from '@/lib/styles'
import Icon from './Icon'
import NoteGraph from './NoteGraph'

type GraphDialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>
  selected: number
  onSelect: (index: number) => void
}

export default function GraphDialog({ dialogRef, selected, onSelect }: GraphDialogProps) {
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="graph-title"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,640px)] max-w-none rounded-lg border border-line bg-surface p-4 text-ink backdrop:bg-black/50 sm:p-5"
    >
      <div className="mb-2 flex items-center justify-between">
        <h2 id="graph-title" className="text-xl font-bold">
          Graph View
        </h2>
        <form method="dialog">
          <button type="submit" aria-label="Close graph" className={iconButton}>
            <Icon name="close" />
          </button>
        </form>
      </div>
      <div className="rounded border border-line">
        <NoteGraph
          selected={selected}
          expanded
          onSelect={(index) => {
            dialogRef.current?.close()
            onSelect(index)
          }}
        />
      </div>
    </dialog>
  )
}
