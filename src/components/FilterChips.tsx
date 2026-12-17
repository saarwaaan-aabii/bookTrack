import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import type { ReadFilter } from '../models/book';
import { theme } from '../theme/theme';
import { commonStyles } from '../theme/commonStyles';

const options: { value: ReadFilter; label: string }[] = [
  { value: 'all', label: 'Tous' },
  { value: 'read', label: 'Lus' },
  { value: 'unread', label: 'À lire' },
];

export type FilterChipsProps = {
  selected: ReadFilter;
  onSelect: (value: ReadFilter) => void;
};

// Filtres Tous / Lus / À lire : un seul choix actif.
// Composant contrôlé : le parent garde le filtre choisi et le reçoit par onSelect.
export default function FilterChips({ selected, onSelect }: FilterChipsProps) {
  return (
    <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel="Filtrer par statut de lecture">
      {options.map(option => {
        const isSelected = option.value === selected;
        return (
          <Pressable
            key={option.value}
            onPress={() => onSelect(option.value)}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ checked: isSelected }}
            style={({ pressed }) => [styles.chip, isSelected && styles.selected, pressed && commonStyles.pressed]}>
            <AppText style={[styles.label, isSelected && styles.selectedLabel]}>
              {isSelected ? '✓ ' : ''}{option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  chip: {
    minHeight: theme.sizes.touchTarget,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radii.pill,
    borderWidth: theme.borders.thin,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
  },
  selected: { backgroundColor: theme.colors.primary },
  label: { color: theme.colors.primary, fontWeight: '600' },
  selectedLabel: { color: theme.colors.onPrimary },
});
