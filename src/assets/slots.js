export const SLOTS = Array.from({ length: 24 }, (_, i) => {
  const day = i + 1
  const n = String(day).padStart(2, '0')
  return { day, image: `/assets/seals/seal-${n}.jpg` }
})

export function localDateStr(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function doorStatus(day, today, openedDays, openedOn) {
  if (openedDays.includes(day)) return 'opened'
  if (day > today) return 'locked'

  const todayStr = localDateStr()
  const openedToday = Object.values(openedOn ?? {}).includes(todayStr)
  if (openedToday) return 'blocked'

  // First-time onboarding: if nothing has ever been opened,
  // only day 1 is reachable (regardless of today's date).
  if (openedDays.length === 0) {
    return day === 1 ? 'openable' : 'locked'
  }

  return 'openable'
}

export function displayName(day, names, openedOn) {
  if (names?.[day]) return names[day]
  const date = openedOn?.[day]
  return date ? `Opened ${date}` : `Day ${day}`
}