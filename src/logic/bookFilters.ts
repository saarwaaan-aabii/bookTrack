import type { Book, ReadFilter } from '../models/book';

// Filtre combiné : recherche texte (titre ou auteur) + statut de lecture.
export function filterBooks(books: readonly Book[], query: string, filter: ReadFilter): Book[] {
  const search = query.trim().toLowerCase();
  return books.filter(book => {
    const matchesFilter = filter === 'all' || (filter === 'read' ? book.isRead : !book.isRead);
    const matchesSearch = search === ''
      || book.title.toLowerCase().includes(search)
      || book.author.toLowerCase().includes(search);
    return matchesFilter && matchesSearch;
  });
}
