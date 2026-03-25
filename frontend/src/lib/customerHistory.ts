type SearchItem = { id: string; name: string; viewedAt: number }
type TermItem = { term: string; viewedAt: number }

const KEY = 'mtfd_customer_search_history_v1'
const TERM_KEY = 'mtfd_customer_search_terms_v1'
const MAX_ITEMS = 6

function readHistory(): SearchItem[] {
  if (typeof window === 'undefined') return []
  const raw = window.localStorage.getItem(KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed
    return []
  } catch {
    return []
  }
}

function writeHistory(items: SearchItem[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(KEY, JSON.stringify(items))
}

export function addRestaurantSearch(id: string, name: string) {
  const items = readHistory().filter((item) => item.id !== id)
  items.unshift({ id, name, viewedAt: Date.now() })
  writeHistory(items.slice(0, MAX_ITEMS))
}

export function getRestaurantSearches(): SearchItem[] {
  return readHistory()
}

function readTerms(): TermItem[] {
  if (typeof window === 'undefined') return []
  const raw = window.localStorage.getItem(TERM_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed
    return []
  } catch {
    return []
  }
}

function writeTerms(items: TermItem[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(TERM_KEY, JSON.stringify(items))
}

export function addSearchTerm(term: string) {
  const normalized = term.trim().toLowerCase()
  if (!normalized) return
  const items = readTerms().filter((item) => item.term !== normalized)
  items.unshift({ term: normalized, viewedAt: Date.now() })
  writeTerms(items.slice(0, MAX_ITEMS))
}

export function getSearchTerms(): string[] {
  return readTerms().map((item) => item.term)
}
