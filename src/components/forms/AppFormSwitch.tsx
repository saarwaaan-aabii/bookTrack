import { StyleSheet, Switch, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppText from '../AppText';
import { theme } from '../../theme/theme';
import { commonStyles } from '../../theme/commonStyles';

export type AppFormSwitchProps = { name: string; label: string; onText: string; offText: string };

// Adaptateur Formik <-> Switch natif contrôlé (valeur booléenne).
// Le texte d'état (« Lu » / « Pas encore lu ») évite de dépendre de la couleur seule.
export default function AppFormSwitch({ name, label, onText, offText }: AppFormSwitchProps) {
  const { values, setFieldValue, setFieldTouched } = useFormikContext<Record<string, unknown>>();
  const enabled = values[name] === true;

  return (
    <View style={commonStyles.tile}>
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
        trackColor={{ false: theme.colors.switchOff, true: theme.colors.primary }}
        thumbColor={theme.colors.surface}
        ios_backgroundColor={theme.colors.switchOff}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  copy: { ...commonStyles.fill, gap: theme.spacing.xxs },
});
