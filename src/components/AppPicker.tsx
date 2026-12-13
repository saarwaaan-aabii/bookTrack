import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import Icon from './Icon';
import type { Genre } from '../models/genre';
import { theme } from '../theme/theme';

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
      style={({ pressed }) => [styles.trigger, hasError && styles.error, pressed && styles.pressed]}>
      {selectedItem ? <Icon name={selectedItem.icon} size={32} backgroundColor={selectedItem.color} /> : null}
      <View style={styles.copy}>
        <AppText style={!selectedItem && styles.placeholder}>{selectedItem?.label ?? placeholder}</AppText>
      </View>
      <Ionicons name="chevron-down" size={22} color={theme.colors.primary} accessible={false} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  trigger: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.small,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  copy: { flex: 1, minWidth: 0 },
  placeholder: { color: theme.colors.muted },
  error: { borderColor: theme.colors.danger, borderWidth: 2, backgroundColor: theme.colors.dangerSurface },
  pressed: { opacity: 0.65 },
});
