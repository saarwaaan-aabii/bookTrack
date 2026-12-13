import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import Icon from './Icon';
import type { Genre } from '../models/genre';
import { theme } from '../theme/theme';
import { commonStyles } from '../theme/commonStyles';

export type AppPickerProps = {
  selectedItem: Genre | null;
  onPress: () => void;
  placeholder?: string;
  accessibilityLabel: string;
  hasError?: boolean;
};

// Déclencheur du sélecteur : affiche la valeur actuelle (ou le placeholder) et ouvre la modale.
// Contrôlé par le parent : il ne stocke ni la sélection ni la visibilité.
export default function AppPicker({
  selectedItem, onPress, placeholder = 'Choisir un genre', accessibilityLabel, hasError = false,
}: AppPickerProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: selectedItem?.label ?? placeholder }}
      accessibilityHint="Ouvre la liste des genres"
      style={({ pressed }) => [commonStyles.field, hasError && commonStyles.fieldError, pressed && commonStyles.pressed]}>
      {selectedItem ? <Icon name={selectedItem.icon} size={32} backgroundColor={selectedItem.color} /> : null}
      <View style={styles.copy}>
        <AppText style={!selectedItem && styles.placeholder}>{selectedItem?.label ?? placeholder}</AppText>
      </View>
      <Ionicons name="chevron-down" size={22} color={theme.colors.primary} accessible={false} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  copy: commonStyles.fill,
  placeholder: { color: theme.colors.muted },
});
