import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import { theme } from '../theme/theme';

// Statut de lecture : icône + texte + couleur (jamais la couleur seule).
export default function StatusBadge({ isRead }: { isRead: boolean }) {
  const color = isRead ? theme.colors.read : theme.colors.unread;
  return (
    <View style={[styles.badge, { borderColor: color }]}>
      <Ionicons name={isRead ? 'checkmark-circle' : 'time-outline'} size={16} color={color} accessible={false} />
      <AppText variant="caption" style={[styles.label, { color }]}>{isRead ? 'Lu' : 'À lire'}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xxs,
    borderWidth: theme.borders.thin,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.surface,
  },
  label: { fontWeight: '600' },
});
