// Identifiant stable et unique pour un nouveau livre (pas d'index de tableau).
export function createId(): string {
  return 'book-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}
