// Alphabetical, case-insensitive ordering for item lists
export const byName = (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })

// Sort every list in a { storageId: items[] } map (compartments, lockers)
export function sortAllLists(map) {
  return Object.fromEntries(
    Object.entries(map).map(([id, items]) => [id, Array.isArray(items) ? [...items].sort(byName) : items])
  )
}
