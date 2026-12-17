import { StyleSheet, View } from 'react-native';
import { useFormikContext } from 'formik';
import GenreModalPicker from '../GenreModalPicker';
import ErrorMessage from './ErrorMessage';
import FieldLabel from './FieldLabel';
import { findGenre } from '../../data/genres';
import { theme } from '../../theme/theme';

export type AppFormPickerProps = { name: string; label: string; required?: boolean };

// Relie le sélecteur de genre à Formik (comme au M08) :
// Formik stocke l'id du genre ; on retrouve le genre complet pour l'afficher.
export default function AppFormPicker({ name, label, required = false }: AppFormPickerProps) {
  const { values, errors, touched, setFieldValue, setFieldTouched } = useFormikContext<Record<string, string>>();
  const error = errors[name];
  const showError = Boolean(touched[name]) && Boolean(error);

  return (
    <View style={styles.field}>
      <FieldLabel label={label} required={required} />
      <GenreModalPicker
        value={findGenre(values[name])}
        accessibilityLabel={required ? `${label}, obligatoire` : label}
        hasError={showError}
        onChange={genre => {
          setFieldValue(name, genre.id);
          setFieldTouched(name, true, false);
        }}
      />
      <ErrorMessage error={error} visible={showError} />
    </View>
  );
}

const styles = StyleSheet.create({ field: { gap: theme.spacing.xs } });
