import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';
import { commonStyles } from '../theme/commonStyles';

// Ligne « étiquette : valeur » de l'écran détail.
export default function InfoRow({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <View style={commonStyles.row}>
      <Icon name={icon} size={36} backgroundColor={theme.colors.selected} color={theme.colors.primary} />
      <View style={commonStyles.fill}>
        <AppText variant="caption">{label}</AppText>
        <AppText style={styles.value}>{value}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  value: { fontWeight: '600' },
});
