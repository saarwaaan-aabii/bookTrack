import type { Genre } from '../models/genre';

// Source unique des genres : le formulaire stocke uniquement l'id (stable).
export const genres: readonly Genre[] = [
  { id: 'novel', label: 'Roman', icon: 'book-outline', color: '#1f4d3a' },
  { id: 'scifi', label: 'Science-fiction', icon: 'rocket-outline', color: '#2c4f7c' },
  { id: 'fantasy', label: 'Fantasy', icon: 'sparkles-outline', color: '#5b3f7a' },
  { id: 'crime', label: 'Policier', icon: 'search-outline', color: '#7a2f2b' },
  { id: 'biography', label: 'Biographie', icon: 'person-outline', color: '#7a5a2b' },
  { id: 'essay', label: 'Essai', icon: 'bulb-outline', color: '#3d6b6b' },
  { id: 'comics', label: 'BD / Manga', icon: 'chatbubbles-outline', color: '#a1521f' },
];

export const genreIds = genres.map(genre => genre.id);

export function findGenre(id: string): Genre | null {
  return genres.find(genre => genre.id === id) ?? null;
}
