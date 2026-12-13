import { StyleSheet, Switch, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppText from '../AppText';
import { theme } from '../../theme/theme';

export type AppFormSwitchProps = { name: string; label: string; onText: string; offText: string };

// Adaptateur Formik <-> Switch natif contrôlé (valeur booléenne).
// Le texte d'état (« Lu » / « Pas encore lu ») évite de dépendre de la couleur seule.
export default function AppFormSwitch({ name, label, onText, offText }: AppFormSwitchProps) {
  const { values, setFieldValue, setFieldTouched } = useFormikContext<Record<string, unknown>>();
  const enabled = values[name] === true;

  return (
    <View style={styles.row}>
      <View style={styles.copy}>
        <AppText variant="label">{label}</AppText>
        <AppText variant="caption">{enabled ? onText : offText}</AppText>
      </View>
      <Switch
        accessibilityLabel={label}
        accessibilityState={{ checked: enabled }}
        value={enabled}
        onValueChange={next => {
          void setFieldValue(name, next);
          void setFieldTouched(name, true, false);
        }}
        trackColor={{ false: '#b8b2a5', true: theme.colors.primary }}
        thumbColor={theme.colors.surface}
        ios_backgroundColor="#b8b2a5"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 64,
    padding: theme.spacing.md,
    borderRadius: theme.radii.small,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  copy: { flex: 1, minWidth: 0, gap: 2 },
});
