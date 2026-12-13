export const MIN_PAGES = 1;
export const MAX_PAGES = 10000;

// Convertit le texte saisi en nombre de pages, ou renvoie null s'il est invalide.
// On valide la chaîne ENTIÈRE avant de convertir (pas de parseInt qui accepterait "12abc").
export function parsePages(text: string): number | null {
  const trimmed = text.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const pages = Number(trimmed);
  if (!Number.isSafeInteger(pages) || pages < MIN_PAGES || pages > MAX_PAGES) return null;
  return pages;
}

// Garde uniquement les chiffres pendant la saisie (un collage "12 p." devient "12").
export function keepDigits(text: string): string {
  return text.replace(/\D/g, '');
}
