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

// All 24 seal image paths, in canonical order
export const SEAL_IMAGES = Array.from({ length: 24 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0')
  return `/assets/seals/seal-${n}.jpg`
})

export function shuffledImages() {
  const arr = [...SEAL_IMAGES]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

// Resolve the image for a given day, given the user's saved permutation.
// Falls back to the canonical image if no permutation exists yet.
export function imageForDay(day, sealOrder) {
  if (sealOrder?.[day - 1]) return sealOrder[day - 1]
  return SEAL_IMAGES[day - 1]
}

export function displayName(day, names, openedOn, t) {
  if (names?.[day]) return names[day]
  const date = openedOn?.[day]
  if (date) return `${t ? t('openedPrefix') : 'Opened'} ${date}`
  return `${t ? t('day') : 'Day'} ${day}`
}