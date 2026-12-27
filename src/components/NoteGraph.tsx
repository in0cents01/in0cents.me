import { notes } from '@/data/notes'

type GraphNode = {
  title: string
  index: number
  position: string
}

// TODO: graph only has 2 fixed nodes, add more notes
const graphNodes: GraphNode[] = [
  { title: 'That Sothoun', index: -1, position: 'left-[70%] top-[52%]' },
  { title: notes[2].title, index: 2, position: 'left-[42%] top-[67%]' },
]

type NoteGraphProps = {
  selected: number
  onSelect: (index: number) => void
  expanded?: boolean
}

export default function NoteGraph({ selected, onSelect, expanded = false }: NoteGraphProps) {
  return (
    <div className={`relative ${expanded ? 'h-[min(55vh,420px)]' : 'h-[250px]'}`}>
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M42 67 L70 52"
          stroke="var(--color-line)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {graphNodes.map((node) => (
        <button
          key={node.index}
          type="button"
          onClick={() => onSelect(node.index)}
          aria-current={selected === node.index ? 'page' : undefined}
          className={`group absolute flex min-h-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded px-2 font-sans text-[12px] leading-4 text-muted ${node.position}`}
        >
          <span className="absolute bottom-[calc(50%+2px)] whitespace-nowrap group-hover:underline">
            {node.title}
          </span>
          <span
            className={`size-2 rounded-full border border-surface ${selected === node.index ? 'bg-accent' : 'bg-node'}`}
          />
        </button>
      ))}
    </div>
  )
}
