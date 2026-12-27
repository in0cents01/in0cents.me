import { comments } from '@/data/comments'

type CommentListProps = {
  newestFirst: boolean
}

export default function CommentList({ newestFirst }: CommentListProps) {
  const ordered = newestFirst ? [...comments].reverse() : comments

  return (
    <div className="mt-4 grid gap-3">
      {ordered.map((comment) => (
        <article key={comment.name} className="rounded-md border border-line bg-panel px-4 py-2">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`grid size-8 place-items-center rounded-full font-bold text-white ${comment.color}`}
            >
              {comment.initials}
            </span>
            <span className="font-semibold">{comment.name}</span>
            <time className="text-muted" dateTime={comment.date}>
              {comment.displayDate}
            </time>
          </div>
          <p className="pt-2 pb-1 pl-10">{comment.body}</p>
        </article>
      ))}
    </div>
  )
}
