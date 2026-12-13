import { ScrollView, StyleSheet, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppText from '../components/AppText';
import BookCover from '../components/BookCover';
import InfoRow from '../components/InfoRow';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import StatusBadge from '../components/StatusBadge';
import { findGenre } from '../data/genres';
import type { Book } from '../models/book';
import { theme } from '../theme/theme';
import { confirmAction } from '../utils/confirmAction';
import { commonStyles } from '../theme/commonStyles';

export type BookDetailScreenProps = {
  book: Book;
  onBack: () => void;
  onEdit: () => void;
  onDelete: (id: string) => void;
};

// Écran détail d'un livre, avec Modifier et Supprimer (après confirmation).
export default function BookDetailScreen({ book, onBack, onEdit, onDelete }: BookDetailScreenProps) {
  const genre = findGenre(book.genreId);

  function askDelete() {
    confirmAction(
      'Supprimer ce livre ?',
      `« ${book.title} » sera retiré de votre bibliothèque.`,
      'Supprimer',
      () => onDelete(book.id),
    );
  }

  return (
    <Screen>
      <ScreenHeader title="Détail du livre" onBack={onBack} backLabel="Retour à la liste" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <BookCover genreId={book.genreId} size="large" />
          <View style={styles.heroCopy}>
            <AppText variant="title" accessibilityRole="header">{book.title}</AppText>
            <AppText variant="subtitle" style={styles.author}>{book.author}</AppText>
            <StatusBadge isRead={book.isRead} />
          </View>
        </View>

        <View style={styles.card}>
          <InfoRow icon={genre?.icon ?? 'book-outline'} label="Genre" value={genre?.label ?? 'Genre inconnu'} />
          <InfoRow icon="document-text-outline" label="Nombre de pages" value={`${book.pages} pages`} />
          <InfoRow
            icon={book.isRead ? 'checkmark-done-outline' : 'time-outline'}
            label="Statut"
            value={book.isRead ? 'Lu' : 'Pas encore lu'}
          />
        </View>

        <View style={styles.card}>
          <AppText variant="label">Résumé / notes</AppText>
          <AppText style={!book.summary && styles.muted}>
            {book.summary || 'Aucun résumé pour ce livre.'}
          </AppText>
        </View>

        <View style={commonStyles.actions}>
          <View style={commonStyles.action}>
            <AppButton label="Modifier" icon="create-outline" onPress={onEdit} />
          </View>
          <View style={commonStyles.action}>
            <AppButton label="Supprimer" icon="trash-outline" variant="danger" onPress={askDelete} />
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing.md, gap: theme.spacing.md, paddingBottom: theme.spacing.xl },
  hero: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: theme.spacing.md },
  heroCopy: { flex: 1, minWidth: 180, gap: theme.spacing.sm },
  author: { color: theme.colors.muted, fontWeight: '400' },
  card: { ...commonStyles.card, gap: theme.spacing.ms },
  muted: { color: theme.colors.muted, fontStyle: 'italic' },
});
