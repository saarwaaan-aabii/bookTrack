import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from '../AppText';
import { theme } from '../../theme/theme';

export type ErrorMessageProps = { error?: string; visible?: boolean };

// Message d'erreur uniforme : icône + préfixe « Erreur : » + couleur (plus que la couleur seule),
// annoncé poliment aux lecteurs d'écran. N'affiche rien si invisible ou sans erreur.
export default function ErrorMessage({ error, visible = false }: ErrorMessageProps) {
  if (!visible || !error) return null;
  return (
    <View style={styles.row}>
      <Ionicons name="alert-circle" size={18} color={theme.colors.danger} accessible={false} />
      <AppText accessibilityLiveRegion="polite" style={styles.text}>Erreur : {error}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing.xs },
  text: { flex: 1, color: theme.colors.danger, fontWeight: '600' },
});
