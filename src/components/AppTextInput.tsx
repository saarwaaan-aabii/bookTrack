import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';
import { typography } from '../theme/typography';

export type AppTextInputProps = TextInputProps & { icon?: IconName; hasError?: boolean };

// Champ texte réutilisable : surface commune, icône optionnelle, props natives transmises.
// hasError épaissit la bordure en rouge (complété par un message texte, jamais la couleur seule).
export default function AppTextInput({ icon, hasError = false, style, multiline, ...props }: AppTextInputProps) {
  return (
    <View style={[styles.container, multiline && styles.multiline, hasError && styles.error]}>
      {icon ? <Icon name={icon} size={32} /> : null}
      <TextInput
        placeholderTextColor={theme.colors.muted}
        {...props}
        multiline={multiline}
        style={[styles.input, multiline && styles.multilineInput, style]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.small,
    backgroundColor: theme.colors.surface,
  },
  input: { ...typography.body, flex: 1, minWidth: 0, color: theme.colors.text, padding: 0 },
  multiline: { alignItems: 'flex-start' },
  multilineInput: { minHeight: 120, textAlignVertical: 'top' },
  error: { borderColor: theme.colors.danger, borderWidth: 2, backgroundColor: theme.colors.dangerSurface },
});
