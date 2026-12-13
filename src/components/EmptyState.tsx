import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';

export type EmptyStateProps = { icon: IconName; title: string; message: string; action?: ReactNode };

// Message affiché quand la liste est vide (et éventuellement une action pour en sortir).
export default function EmptyState({ icon, title, message, action }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Icon name={icon} size={72} backgroundColor={theme.colors.selected} color={theme.colors.primary} />
      <AppText variant="subtitle" style={styles.center}>{title}</AppText>
      <AppText style={[styles.center, styles.message]}>{message}</AppText>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: theme.spacing.md, padding: theme.spacing.lg },
  center: { textAlign: 'center' },
  message: { color: theme.colors.muted },
});
