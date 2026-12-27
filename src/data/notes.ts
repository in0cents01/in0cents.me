export type Note = {
  title: string
  body: string
}

export type NoteEntry = Note & {
  index: number
}

// TODO: replace these sample notes with my own writing
export const notes: Note[] = [
  {
    title: 'Friendly: Social network for my friends',
    body: 'Most social apps are built to help you meet more people. Friendly is an experiment in doing the opposite: making it easier to keep up with the people you already know.',
  },
  {
    title: 'Bicycle Trips',
    body: 'A small log of the places I’ve been on two wheels. The best part of a long ride is usually the bit I didn’t plan.',
  },
  {
    title: 'Verbose',
    body: 'A notebook for longer thoughts about software, collaboration, and the small details that make tools pleasant to use.',
  },
  {
    title: 'Bicycle Trip. Moscow → Minsk. 750 km',
    body: 'Seven hundred and fifty kilometers of quiet roads, small towns, and questionable weather. I took fewer photos than expected and remembered more than I thought I would.',
  },
  {
    title: 'Digital Epidemic',
    body: 'A few observations on how ideas move across the internet, and what changes when passing something along takes less effort than thinking about it.',
  },
  {
    title: 'What I’m working on',
    body: 'A running list of independent projects and the ideas that keep finding their way back onto my desk.',
  },
  {
    title: 'The small web',
    body: 'Personal websites are a refreshing place to spend time. Nobody has to agree on what they should look like, and that’s part of the fun.',
  },
  {
    title: 'On collaboration',
    body: 'The best projects I’ve worked on started with a conversation, not a roadmap.',
  },
  {
    title: 'A tiny reading list',
    body: 'A place to collect writing I want to return to, rather than letting it disappear into a folder of bookmarks.',
  },
  {
    title: 'Notes on making things',
    body: 'Make one small thing work well before you make it bigger. It’s simple advice that I keep having to relearn.',
  },
  {
    title: 'A weekend in the woods',
    body: 'Two days offline, a slow walk, and a reminder that not everything needs documenting.',
  },
  {
    title: 'My everyday tools',
    body: 'A text editor, a terminal, a browser, and a sheet of paper. The paper still wins for sketching an idea.',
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
