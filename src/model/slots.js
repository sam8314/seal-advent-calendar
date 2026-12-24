export const SLOTS = Array.from({ length: 24 }, (_, i) => {
  const day = i + 1
  const n = String(day).padStart(2, '0')
  return { day, image: `/assets/seals/seal-${n}.jpg` }
})

export function doorStatus(day, today, openedDays) {
  if (openedDays.includes(day)) return 'opened'
  if (day > today) return 'locked'
  return 'openable'
}