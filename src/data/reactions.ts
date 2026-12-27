export type Reaction = {
  icon: string
  label: string
  count: number
}

// TODO: reaction counts are fake numbers
export const reactions: Reaction[] = [
  { icon: '👍', label: 'Thumbs up', count: 3 },
  { icon: '😄', label: 'Smile', count: 1 },
  { icon: '🎉', label: 'Celebrate', count: 1 },
  { icon: '❤️', label: 'Heart', count: 12 },
  { icon: '🚀', label: 'Rocket', count: 2 },
  { icon: '👀', label: 'Eyes', count: 3 },
]
