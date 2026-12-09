/**
 * localStorage that never throws. Safari private browsing and some embedded browsers make every storage call fail,
 * which would otherwise take down the sound toggle and the flight-mode launch with it; reads fall back to the
 * default, writes simply do not persist.
 */
export function readItem(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage is unavailable; the setting just will not survive the visit.
  }
}
