import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import { theme } from '../theme/theme';
import { commonStyles } from '../theme/commonStyles';

export type ScreenHeaderProps = { title: string; onBack?: () => void; backLabel?: string };

// En-tête commun : titre + bouton retour optionnel (navigation par état).
export default function ScreenHeader({ title, onBack, backLabel = 'Retour' }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel={backLabel}
          hitSlop={8}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.onPrimary} accessible={false} />
        </Pressable>
      ) : null}
      <AppText variant="subtitle" style={styles.title} accessibilityRole="header">{title}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    minHeight: theme.sizes.header,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.primary,
  },
  back: {
    width: theme.sizes.touchTarget,
    height: theme.sizes.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.pill,
  },
  title: { flex: 1, color: theme.colors.onPrimary },
  pressed: { ...commonStyles.pressed, backgroundColor: theme.colors.pressedOverlay },
});
