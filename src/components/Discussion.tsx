import { useState } from 'react'
import { comments } from '@/data/comments'
import CommentList from './CommentList'
import ReactionBar from './ReactionBar'

const orderOptions = ['Oldest', 'Newest']

export default function Discussion() {
  const [newestFirst, setNewestFirst] = useState(true)

  return (
    <section
      aria-label="Sample discussion"
      className="mt-8 border-t border-line pt-8 font-sans text-sm"
    >
      <ReactionBar />
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3">
        <p id="comments" className="scroll-mt-6">
          <span className="text-base font-semibold underline">{comments.length} comments</span>
          <span className="ml-2 text-muted">
            · <i>sample discussion</i>
          </span>
        </p>
        <div className="flex" role="group" aria-label="Comment order">
          {orderOptions.map((order) => {
            const active = newestFirst === (order === 'Newest')
            return (
              <button
                key={order}
                type="button"
                aria-pressed={active}
                onClick={() => setNewestFirst(order === 'Newest')}
                className="group flex min-h-11 cursor-pointer items-center rounded-md"
              >
                <span
                  className={`rounded-md border px-3 py-1 ${active ? 'border-node bg-surface font-semibold' : 'border-transparent bg-soft text-muted group-hover:border-node'}`}
                >
                  {order}
                </span>
              </button>
            )
          })}
        </div>
      </div>
      <CommentList newestFirst={newestFirst} />
    </section>
  )
}
