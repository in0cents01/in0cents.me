export type DisplayDate = {
  dateTime: string
  label: string
}

export const homeDate: DisplayDate = {
  dateTime: '2026-11-21',
  label: 'Nov 21, 2026',
}

// TODO: all notes show the same date (Sep 14, 2026), give each note its own
export const noteDate: DisplayDate = {
  dateTime: '2026-11-21',
  label: 'Nov 21, 2026',
}
