/** Pass through database services without merging static fallback data */
export function mergeCanonicalServiceCopy<T extends { id: string; title: string; description?: string; imageUrl?: string | null; features?: string[] | null }>(
  dbServices: T[]
): T[] {
  return dbServices
}
