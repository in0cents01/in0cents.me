export type Comment = {
  name: string
  initials: string
  date: string
  displayDate: string
  body: string
  color: string
}

// TODO: sample comments, remove or connect a real comment service
export const comments: Comment[] = [
  {
    name: 'mira',
    initials: 'M',
    date: '2025-12-04',
    displayDate: 'Dec 4',
    body: 'Always glad to find another little corner of the web like this.',
    color: 'bg-[#4e6053]',
  },
  {
    name: 'justarizzz',
    initials: 'J',
    date: '2026-07-02',
    displayDate: 'Jul 2',
    body: 'Love the simplicity of this site. The bicycle notes were a great read!',
    color: 'bg-[#3c516b]',
  },
]
