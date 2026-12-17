import { StyleSheet, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppTextInput, { type AppTextInputProps } from '../AppTextInput';
import ErrorMessage from './ErrorMessage';
import FieldLabel from './FieldLabel';
import { theme } from '../../theme/theme';

export type AppFormFieldProps = Omit<AppTextInputProps, 'value' | 'onChangeText' | 'onBlur' | 'hasError'> & {
  name: string;
  label: string;
  required?: boolean;
  formatValue?: (text: string) => string; // ex. : keepDigits pour le nombre de pages
};

// Champ texte relié à Formik par son nom (comme au M08) :
// Formik fournit la valeur, le changement, le blur et l'erreur.
export default function AppFormField({ name, label, required = false, formatValue, ...props }: AppFormFieldProps) {
  const { values, errors, touched, setFieldValue, handleBlur } = useFormikContext<Record<string, string>>();
  const error = errors[name];
  const showError = Boolean(touched[name]) && Boolean(error);

  return (
    <View style={styles.field}>
      <FieldLabel label={label} required={required} />
      <AppTextInput
        accessibilityLabel={required ? `${label}, obligatoire` : label}
        {...props}
        hasError={showError}
        value={values[name]}
        onChangeText={text => setFieldValue(name, formatValue ? formatValue(text) : text)}
        onBlur={handleBlur(name)}
      />
      <ErrorMessage error={error} visible={showError} />
    </View>
  );
}

const styles = StyleSheet.create({ field: { gap: theme.spacing.xs } });
