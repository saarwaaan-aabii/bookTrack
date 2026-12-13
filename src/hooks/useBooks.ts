import { useState } from 'react';
import type { Book } from '../models/book';
import { sampleBooks } from '../data/sampleBooks';

// Hook personnalisé : seul propriétaire de la collection de livres.
// Toutes les mises à jour sont immuables (nouveau tableau), donc la FlatList se met à jour immédiatement.
export function useBooks() {
  const [books, setBooks] = useState<Book[]>(() => [...sampleBooks]);

  function addBook(book: Book) {
    setBooks(previous => [book, ...previous]);
  }

  function updateBook(updated: Book) {
    setBooks(previous => previous.map(book => (book.id === updated.id ? updated : book)));
  }

  function deleteBook(id: string) {
    setBooks(previous => previous.filter(book => book.id !== id));
  }

  function restoreSamples() {
    setBooks([...sampleBooks]);
  }

  function findBook(id: string): Book | null {
    return books.find(book => book.id === id) ?? null;
  }

  return { books, addBook, updateBook, deleteBook, restoreSamples, findBook };
}
