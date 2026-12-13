import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import FontGate from './src/components/FontGate';
import { useBooks } from './src/hooks/useBooks';
import BookDetailScreen from './src/screens/BookDetailScreen';
import BookFormScreen from './src/screens/BookFormScreen';
import BookListScreen from './src/screens/BookListScreen';

// Navigation simple par état : l'écran affiché dépend de « route ».
type Route =
  | { name: 'list' }
  | { name: 'detail'; bookId: string }
  | { name: 'form'; bookId: string | null }; // bookId null = création

export default function App() {
  const { books, addBook, updateBook, deleteBook, restoreSamples, findBook } = useBooks();
  const [route, setRoute] = useState<Route>({ name: 'list' });

  function renderScreen() {
    if (route.name === 'detail') {
      const book = findBook(route.bookId);
      if (book) {
        return (
          <BookDetailScreen
            book={book}
            onBack={() => setRoute({ name: 'list' })}
            onEdit={() => setRoute({ name: 'form', bookId: book.id })}
            onDelete={id => {
              deleteBook(id);
              setRoute({ name: 'list' });
            }}
          />
        );
      }
    }

    if (route.name === 'form') {
      const book = route.bookId ? findBook(route.bookId) : null;
      return (
        <BookFormScreen
          key={route.bookId ?? 'new'}
          book={book}
          onCancel={() => setRoute(book ? { name: 'detail', bookId: book.id } : { name: 'list' })}
          onSave={saved => {
            if (book) updateBook(saved);
            else addBook(saved);
            setRoute({ name: 'detail', bookId: saved.id });
          }}
        />
      );
    }

    return (
      <BookListScreen
        books={books}
        onOpenBook={id => setRoute({ name: 'detail', bookId: id })}
        onAddBook={() => setRoute({ name: 'form', bookId: null })}
        onRestoreSamples={restoreSamples}
      />
    );
  }

  return (
    <SafeAreaProvider>
      <FontGate>
        <StatusBar style="light" />
        {renderScreen()}
      </FontGate>
    </SafeAreaProvider>
  );
}
