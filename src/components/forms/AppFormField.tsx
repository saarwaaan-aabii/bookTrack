import { StyleSheet, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppText from '../AppText';
import AppTextInput, { type AppTextInputProps } from '../AppTextInput';
import ErrorMessage from './ErrorMessage';
import FieldLabel from './FieldLabel';
import { theme } from '../../theme/theme';

export type AppFormFieldProps = Omit<
  AppTextInputProps,
  'value' | 'defaultValue' | 'onChangeText' | 'onBlur' | 'hasError'
> & {
  name: string;
  label: string;
  required?: boolean;
  formatValue?: (text: string) => string; // ex. : ne garder que les chiffres
  showCharacterCount?: boolean;
};

// Champ texte relié à Formik par son nom : valeur, changement, blur, erreur.
// Les props natives (keyboardType, multiline, placeholder...) sont transmises ;
// les liaisons Formik sont appliquées APRÈS pour ne pas être écrasées.
export default function AppFormField({
  name, label, required = false, formatValue, showCharacterCount = false, ...props
}: AppFormFieldProps) {
  const { values, errors, touched, setFieldValue, handleBlur } = useFormikContext<Record<string, unknown>>();
  const rawValue = values[name];
  const value = typeof rawValue === 'string' ? rawValue : '';
  const error = typeof errors[name] === 'string' ? (errors[name] as string) : undefined;
  const showError = Boolean(touched[name]) && Boolean(error);

  return (
    <View style={styles.field}>
      <FieldLabel label={label} required={required} />
      <AppTextInput
        accessibilityLabel={required ? `${label}, obligatoire` : label}
        {...props}
        hasError={showError}
        value={value}
        onChangeText={text => void setFieldValue(name, formatValue ? formatValue(text) : text)}
        onBlur={handleBlur(name)}
      />
      {showCharacterCount && props.maxLength ? (
        <AppText variant="caption" style={styles.counter}>{value.length} / {props.maxLength} caractères</AppText>
      ) : null}
      <ErrorMessage error={error} visible={showError} />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: theme.spacing.xs },
  counter: { textAlign: 'right' },
});
