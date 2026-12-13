import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { findGenre } from '../data/genres';
import { theme } from '../theme/theme';

export type BookCoverProps = { genreId: string; size?: 'small' | 'large' };

// « Couverture » décorative : couleur et icône du genre (pas d'image à charger).
export default function BookCover({ genreId, size = 'small' }: BookCoverProps) {
  const genre = findGenre(genreId);
  const dimensions = size === 'small' ? styles.small : styles.large;
  return (
    <View
      style={[styles.cover, dimensions, { backgroundColor: genre?.color ?? theme.colors.muted }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants">
      <View style={styles.spine} />
      <Ionicons name={genre?.icon ?? 'book-outline'} size={size === 'small' ? 24 : 48} color={theme.colors.onPrimary} />
    </View>
  );
}

// Dimensions propres à la couverture (forme d'un livre), pas réutilisées ailleurs.
const styles = StyleSheet.create({
  cover: { alignItems: 'center', justifyContent: 'center', borderRadius: theme.radii.cover, overflow: 'hidden' },
  small: { width: 48, height: 68 },
  large: { width: 110, height: 156 },
  spine: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, backgroundColor: theme.colors.coverSpine },
});
