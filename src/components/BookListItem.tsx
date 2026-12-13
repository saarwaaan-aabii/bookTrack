import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import BookCover from './BookCover';
import StatusBadge from './StatusBadge';
import { findGenre } from '../data/genres';
import type { Book } from '../models/book';
import { theme } from '../theme/theme';
import { commonStyles } from '../theme/commonStyles';
import { shadows } from '../theme/shadows';

export type BookListItemProps = { book: Book; onPress: () => void };

// Ligne de la collection : couverture fixe à gauche, texte flexible qui passe à la ligne.
export default function BookListItem({ book, onPress }: BookListItemProps) {
  const genreLabel = findGenre(book.genreId)?.label ?? 'Genre inconnu';
  const status = book.isRead ? 'lu' : 'à lire';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${book.title}, de ${book.author}. ${genreLabel}, ${book.pages} pages, ${status}.`}
      accessibilityHint="Affiche le détail du livre"
      style={({ pressed }) => [styles.card, pressed && commonStyles.pressed]}>
      <BookCover genreId={book.genreId} />
      <View style={styles.copy}>
        <AppText style={styles.title}>{book.title}</AppText>
        <AppText style={styles.author}>{book.author}</AppText>
        <AppText variant="caption">{genreLabel} · {book.pages} pages</AppText>
        <StatusBadge isRead={book.isRead} />
      </View>
      <Ionicons name="chevron-forward" size={22} color={theme.colors.muted} accessible={false} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { ...commonStyles.card, ...commonStyles.row, minHeight: theme.sizes.listItem, ...shadows.card },
  copy: { ...commonStyles.fill, gap: theme.spacing.xs },
  title: { fontWeight: '700' },
  author: { color: theme.colors.muted },
});
