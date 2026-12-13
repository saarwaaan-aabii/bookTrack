import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppButton from '../components/AppButton';
import AppText from '../components/AppText';
import AppTextInput from '../components/AppTextInput';
import BookListItem from '../components/BookListItem';
import EmptyState from '../components/EmptyState';
import FilterChips, { type ChipOption } from '../components/FilterChips';
import Screen from '../components/Screen';
import { filterBooks } from '../logic/bookFilters';
import type { Book, ReadFilter } from '../models/book';
import { theme } from '../theme/theme';
import { commonStyles } from '../theme/commonStyles';
import { shadows } from '../theme/shadows';

const filterOptions: readonly ChipOption<ReadFilter>[] = [
  { value: 'all', label: 'Tous' },
  { value: 'read', label: 'Lus' },
  { value: 'unread', label: 'À lire' },
];

export type BookListScreenProps = {
  books: Book[];
  onOpenBook: (id: string) => void;
  onAddBook: () => void;
  onRestoreSamples: () => void;
};

// Écran collection : recherche + filtre (état local de l'écran) et FlatList des livres.
export default function BookListScreen({ books, onOpenBook, onAddBook, onRestoreSamples }: BookListScreenProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<ReadFilter>('all');

  const visibleBooks = filterBooks(books, query, filter); // valeur dérivée, pas d'état en double
  const readCount = books.filter(book => book.isRead).length;
  const isFiltering = query.trim() !== '' || filter !== 'all';

  function resetFilters() {
    setQuery('');
    setFilter('all');
  }

  const emptyComponent = books.length === 0 ? (
    <EmptyState
      icon="library-outline"
      title="Votre bibliothèque est vide"
      message="Ajoutez votre premier livre avec le bouton +, ou rechargez les livres d'exemple."
      action={<AppButton label="Recharger les exemples" variant="outline" icon="refresh" onPress={onRestoreSamples} />}
    />
  ) : (
    <EmptyState
      icon="search-outline"
      title="Aucun livre trouvé"
      message="Aucun livre ne correspond à votre recherche ou à ce filtre."
      action={<AppButton label="Réinitialiser les filtres" variant="outline" onPress={resetFilters} />}
    />
  );

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.brand}>
          <Ionicons name="library" size={28} color={theme.colors.accent} accessible={false} />
          <AppText variant="title" style={styles.brandText} accessibilityRole="header">BookTrack</AppText>
        </View>
        <AppText style={styles.stats} accessibilityLiveRegion="polite">
          {books.length} {books.length > 1 ? 'livres' : 'livre'} · {readCount} {readCount > 1 ? 'lus' : 'lu'}
        </AppText>
      </View>

      <View style={styles.controls}>
        <AppTextInput
          icon="search"
          placeholder="Rechercher un titre ou un auteur"
          accessibilityLabel="Rechercher un titre ou un auteur"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        <FilterChips
          options={filterOptions}
          selected={filter}
          onSelect={setFilter}
          accessibilityLabel="Filtrer par statut de lecture"
        />
        {isFiltering ? (
          <AppText variant="caption" accessibilityLiveRegion="polite">
            {visibleBooks.length} résultat{visibleBooks.length > 1 ? 's' : ''} sur {books.length}
          </AppText>
        ) : null}
      </View>

      <FlatList<Book>
        data={visibleBooks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <BookListItem book={item} onPress={() => onOpenBook(item.id)} />}
        ItemSeparatorComponent={() => <View style={commonStyles.separator} />}
        ListEmptyComponent={emptyComponent}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />

      <Pressable
        onPress={onAddBook}
        accessibilityRole="button"
        accessibilityLabel="Ajouter un livre"
        style={({ pressed }) => [styles.fab, pressed && commonStyles.pressed]}>
        <Ionicons name="add" size={32} color={theme.colors.onPrimary} accessible={false} />
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.primary,
    gap: theme.spacing.xs,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  brandText: { color: theme.colors.onPrimary },
  stats: { color: theme.colors.onPrimaryMuted },
  controls: { padding: theme.spacing.md, gap: theme.spacing.ms },
  // Marge basse = hauteur du bouton + ses marges, pour que le dernier livre ne soit pas caché.
  listContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.sizes.fab + theme.spacing.lg + theme.spacing.md,
  },
  fab: {
    position: 'absolute',
    right: theme.spacing.lg,
    bottom: theme.spacing.lg,
    width: theme.sizes.fab,
    height: theme.sizes.fab,
    borderRadius: theme.radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.accent,
    borderWidth: theme.borders.thick,
    borderColor: theme.colors.surface,
    ...shadows.floating,
  },
});
