import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';
import { typography } from '../theme/typography';
import { commonStyles } from '../theme/commonStyles';

export type AppTextInputProps = TextInputProps & { icon?: IconName; hasError?: boolean };

// Champ texte réutilisable : surface commune, icône optionnelle, props natives transmises.
// hasError épaissit la bordure en rouge (complété par un message texte, jamais la couleur seule).
export default function AppTextInput({ icon, hasError = false, style, multiline, ...props }: AppTextInputProps) {
  return (
    <View style={[styles.container, multiline && styles.multiline, hasError && commonStyles.fieldError]}>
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
  container: commonStyles.field,
  input: { ...typography.body, ...commonStyles.fill, color: theme.colors.text, padding: 0 },
  multiline: { alignItems: 'flex-start' },
  multilineInput: { minHeight: theme.sizes.multilineInput, textAlignVertical: 'top' },
});
