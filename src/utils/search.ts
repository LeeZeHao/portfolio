function normalizeSearchText(text: string) {
  return text
    .toLowerCase()
    .replace(/\b(?:large[\s-]+language[\s-]+models?|llms?)\b/g, 'llm')
    .replace(/\b(?:national[\s-]+university[\s-]+of[\s-]+singapore|nus)\b/g, 'nus')
    .replace(/\s+/g, ' ')
    .trim()
}

// Normalize both sides so aliases work in either direction.
export function matchesSearch(text: string, query: string) {
  return normalizeSearchText(text).includes(normalizeSearchText(query))
}
