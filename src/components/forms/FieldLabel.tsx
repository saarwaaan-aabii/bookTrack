import { StyleSheet } from 'react-native';
import AppText from '../AppText';
import { theme } from '../../theme/theme';

// Libellé visible au-dessus de chaque champ, avec * rouge si le champ est obligatoire.
export default function FieldLabel({ label, required = false }: { label: string; required?: boolean }) {
  return (
    <AppText variant="label">
      {label}
      {required ? <AppText variant="label" style={styles.required}> *</AppText> : null}
    </AppText>
  );
}

const styles = StyleSheet.create({
  required: { color: theme.colors.danger },
});
