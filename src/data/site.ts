export type DisplayDate = {
  dateTime: string
  label: string
}

export const homeDate: DisplayDate = {
  dateTime: '2025-11-29',
  label: 'Nov 29, 2025',
}

// TODO: all notes show the same date (Sep 14, 2026), give each note its own
export const noteDate: DisplayDate = {
  dateTime: '2026-09-14',
  label: 'Sep 14, 2026',
}
