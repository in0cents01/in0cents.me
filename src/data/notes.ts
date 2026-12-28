export type Note = {
  title: string
  body: string
  links?: { href: string; label: string }[]
}

export type NoteEntry = Note & {
  index: number
}

// TODO: replace these sample notes with my own writing
export const notes: Note[] = [


  {
    title: 'Project',
    body: 'Things I’m building, with the code in the open.',
    links: [
      { href: 'https://github.com/in0cents01/.dotfiles.git', label: '-dotfiles' },
      { href: 'https://github.com/in0cents01/cshells.git', label: '-shell' },
      // add your next project here
    ],
  },
  {
    title: 'Friendly: Social network for my friends',
    body: 'Most social apps are built to help you meet more people. Friendly is an experiment in doing the opposite: making it easier to keep up with the people you already know.',
  },
  {
    title: 'On collaboration',
    body: 'The best projects I’ve worked on started with a conversation, not a roadmap.',
  },
  {
    title: 'Notes on making things',
    body: 'Make one small thing work well before you make it bigger. It’s simple advice that I keep having to relearn.',
  },
  {
    title: 'Software with a point of view',
    body: 'Some of my favorite tools do less than their competitors, but do it in a way I can understand and trust.',
  },
  {
    title: 'Things I learned this year',
    body: 'Most lessons took more than one try. The useful ones made me curious enough to try again.',
  },
  {
    title: 'Now',
    body: 'Writing small programs, going on longer rides, and making time to catch up with friends.',
  },
]
