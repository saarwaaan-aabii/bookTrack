import { StyleSheet } from 'react-native';
import { theme } from './theme';

export type TypographyVariant = 'body' | 'title' | 'subtitle' | 'caption' | 'label';

// Variantes sémantiques : un écran demande un « rôle » de texte, pas une taille.
export const typography = StyleSheet.create({
  body: { fontSize: 16, lineHeight: 24 },
  title: { fontSize: 26, lineHeight: 32, fontWeight: '700' },
  subtitle: { fontSize: 20, lineHeight: 28, fontWeight: '600' },
  caption: { fontSize: 13, lineHeight: 18, color: theme.colors.muted },
  label: { fontSize: 15, lineHeight: 20, fontWeight: '600' },
});
