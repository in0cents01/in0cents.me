import { useRef, useState } from 'react'
import { reactions } from '@/data/reactions'
import Icon from './Icon'

export default function ReactionBar() {
  const [votes, setVotes] = useState<string[]>([])
  const firstReaction = useRef<HTMLButtonElement>(null)
  const total = reactions.reduce((sum, reaction) => sum + reaction.count, votes.length)

  function toggleVote(label: string) {
    setVotes((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label],
    )
  }

  return (
    <div className="text-center">
      <p aria-live="polite" className="text-base font-semibold">
        {total} reactions
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-2">
        <button
          type="button"
          aria-label="Choose a reaction"
          onClick={() => firstReaction.current?.focus()}
          className="group flex min-h-11 cursor-pointer items-center rounded-full"
        >
          <span className="flex h-[26px] items-center rounded-full border border-line px-1 text-muted group-hover:bg-soft">
            <Icon name="smile" className="size-4" />
          </span>
        </button>
        {reactions.map(({ icon, label, count }, index) => {
          const voted = votes.includes(label)
          return (
            <button
              key={label}
              ref={index === 0 ? firstReaction : undefined}
              type="button"
              aria-label={`${label}, ${count + Number(voted)} reactions`}
              aria-pressed={voted}
              onClick={() => toggleVote(label)}
              className="group flex min-h-11 cursor-pointer items-center rounded-full"
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-[26px] min-w-[39px] items-center justify-center gap-1 rounded-full border px-1.5 text-[12px] tabular-nums group-hover:bg-soft ${voted ? 'border-accent bg-soft text-accent' : 'border-line text-muted'}`}
              >
                {icon} {count + Number(voted)}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
