import { StyleSheet, Switch, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppText from '../AppText';
import { theme } from '../../theme/theme';
import { commonStyles } from '../../theme/commonStyles';

export type AppFormSwitchProps = { name: string; label: string; onText: string; offText: string };

// Switch contrôlé relié à Formik : sa valeur vient de Formik, et onValueChange la met à jour.
// Le texte (onText / offText) indique l'état sans dépendre de la couleur seule.
export default function AppFormSwitch({ name, label, onText, offText }: AppFormSwitchProps) {
  const { values, setFieldValue } = useFormikContext<Record<string, boolean>>();
  const enabled = values[name];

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
          setFieldValue(name, next);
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
