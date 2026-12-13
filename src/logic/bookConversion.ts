import type { Book, BookFormValues } from '../models/book';
import { parsePages } from '../utils/parsePages';

// Valeurs initiales d'un nouveau livre.
export const emptyBookValues: BookFormValues = {
  title: '', author: '', pages: '', summary: '', genreId: '', isRead: false,
};

// Modification : on pré-remplit CHAQUE champ avec la valeur actuelle du livre.
export function bookToFormValues(book: Book): BookFormValues {
  return {
    title: book.title,
    author: book.author,
    pages: String(book.pages),
    summary: book.summary,
    genreId: book.genreId,
    isRead: book.isRead,
  };
}

// Frontière formulaire -> données : on normalise (trim, conversion du nombre).
// Renvoie null si le nombre de pages est invalide (double sécurité après Yup).
export function formValuesToBook(values: BookFormValues, id: string): Book | null {
  const pages = parsePages(values.pages);
  if (pages === null) return null;
  return {
    id,
    title: values.title.trim(),
    author: values.author.trim(),
    pages,
    summary: values.summary.trim(),
    genreId: values.genreId,
    isRead: values.isRead,
  };
}
