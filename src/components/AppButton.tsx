import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import type { IconName } from './Icon';
import { theme } from '../theme/theme';
import { commonStyles } from '../theme/commonStyles';

type Variant = 'primary' | 'secondary' | 'danger' | 'outline';

export type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: IconName;
  disabled?: boolean;
  accessibilityHint?: string;
};

const backgrounds: Record<Variant, string> = {
  primary: theme.colors.primary,
  secondary: theme.colors.secondary,
  danger: theme.colors.danger,
  outline: theme.colors.surface,
};

// Bouton réutilisable : variantes, retour visuel à l'appui, état désactivé réel (pas seulement visuel).
export default function AppButton({
  label, onPress, variant = 'primary', icon, disabled = false, accessibilityHint,
}: AppButtonProps) {
  const textColor = variant === 'outline' ? theme.colors.primary : theme.colors.onPrimary;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: backgrounds[variant] },
        variant === 'outline' && styles.outline,
        pressed && !disabled && commonStyles.pressed,
        disabled && styles.disabled,
      ]}>
      <View style={styles.content}>
        {icon ? <Ionicons name={icon} size={20} color={textColor} accessible={false} /> : null}
        <AppText style={[styles.label, { color: textColor }]}>{label}</AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: theme.sizes.touchTarget,
    paddingVertical: theme.spacing.ms,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radii.small,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outline: { borderWidth: theme.borders.thick, borderColor: theme.colors.primary },
  content: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, flexShrink: 1 },
  label: { fontWeight: '600', textAlign: 'center', flexShrink: 1 },
  disabled: { opacity: theme.opacity.disabled },
});
