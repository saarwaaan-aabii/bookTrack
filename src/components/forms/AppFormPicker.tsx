import { StyleSheet, View } from 'react-native';
import { useFormikContext } from 'formik';
import GenreModalPicker from '../GenreModalPicker';
import ErrorMessage from './ErrorMessage';
import FieldLabel from './FieldLabel';
import { findGenre } from '../../data/genres';
import { theme } from '../../theme/theme';

export type AppFormPickerProps = { name: string; label: string; required?: boolean };

// Adaptateur Formik <-> sélecteur de genre.
// Formik stocke l'ID (chaîne stable) ; on retrouve l'objet Genre pour l'affichage.
// Seule une confirmation modifie la valeur ; ouvrir ou annuler ne touche ni la valeur ni « touched ».
export default function AppFormPicker({ name, label, required = false }: AppFormPickerProps) {
  const { values, errors, touched, setFieldValue, setFieldTouched } = useFormikContext<Record<string, unknown>>();
  const id = typeof values[name] === 'string' ? (values[name] as string) : '';
  const error = typeof errors[name] === 'string' ? (errors[name] as string) : undefined;
  const showError = Boolean(touched[name]) && Boolean(error);

  return (
    <View style={styles.field}>
      <FieldLabel label={label} required={required} />
      <GenreModalPicker
        value={findGenre(id)}
        accessibilityLabel={required ? `${label}, obligatoire` : label}
        hasError={showError}
        onChange={genre => {
          void setFieldValue(name, genre.id);
          void setFieldTouched(name, true, false);
        }}
      />
      <ErrorMessage error={error} visible={showError} />
    </View>
  );
}

const styles = StyleSheet.create({ field: { gap: theme.spacing.xs } });
