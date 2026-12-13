import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { theme } from '../theme/theme';
import { commonStyles } from '../theme/commonStyles';

export type ChipOption<T extends string> = { value: T; label: string };
export type FilterChipsProps<T extends string> = {
  options: readonly ChipOption<T>[];
  selected: T;
  onSelect: (value: T) => void;
  accessibilityLabel: string;
};

// Groupe de filtres : un seul choix actif, état « sélectionné » exposé à l'accessibilité.
export default function FilterChips<T extends string>({
  options, selected, onSelect, accessibilityLabel,
}: FilterChipsProps<T>) {
  return (
    <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel}>
      {options.map(option => {
        const isSelected = option.value === selected;
        return (
          <Pressable
            key={option.value}
            onPress={() => onSelect(option.value)}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ selected: isSelected, checked: isSelected }}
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
