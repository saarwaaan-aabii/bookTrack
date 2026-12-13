import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppButton from './AppButton';
import AppPicker from './AppPicker';
import AppText from './AppText';
import Icon from './Icon';
import { genres } from '../data/genres';
import type { Genre } from '../models/genre';
import { theme } from '../theme/theme';

export type GenreModalPickerProps = {
  value: Genre | null;
  onChange: (genre: Genre) => void;
  accessibilityLabel: string;
  hasError?: boolean;
};

// Sélecteur de genre dans une Modal, avec CONFIRMATION explicite :
// - toucher une ligne ne change qu'une sélection temporaire (draftId) ;
// - « Confirmer » transmet le choix au parent (onChange) ;
// - « Annuler » ou le bouton Retour Android ferment sans rien modifier.
// Indépendant de Formik : réutilisable hors formulaire.
export default function GenreModalPicker({ value, onChange, accessibilityLabel, hasError }: GenreModalPickerProps) {
  const [visible, setVisible] = useState(false);
  const [draftId, setDraftId] = useState<string | null>(null);

  function open() {
    setDraftId(value?.id ?? null); // la modale part toujours de la valeur enregistrée
    setVisible(true);
  }

  function close() {
    setVisible(false);
  }

  function confirm() {
    const chosen = genres.find(genre => genre.id === draftId);
    if (chosen) onChange(chosen);
    close();
  }

  return (
    <>
      <AppPicker selectedItem={value} onPress={open} accessibilityLabel={accessibilityLabel} hasError={hasError} />
      <Modal visible={visible} animationType="slide" onRequestClose={close}>
        <SafeAreaView style={styles.modal} accessibilityViewIsModal>
          <View style={styles.header}>
            <AppText variant="subtitle" accessibilityRole="header">Choisir un genre</AppText>
            <AppText variant="caption">
              Genre actuel : {value?.label ?? 'aucun'}. Touchez un genre puis confirmez.
            </AppText>
          </View>
          <FlatList<Genre>
            data={genres}
            keyExtractor={item => item.id}
            extraData={draftId}
            contentContainerStyle={styles.list}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => {
              const isSelected = item.id === draftId;
              return (
                <Pressable
                  onPress={() => setDraftId(item.id)}
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                  accessibilityState={{ selected: isSelected }}
                  style={({ pressed }) => [styles.row, isSelected && styles.selectedRow, pressed && styles.pressed]}>
                  <Icon name={item.icon} size={40} backgroundColor={item.color} />
                  <AppText style={[styles.rowLabel, isSelected && styles.selectedLabel]}>{item.label}</AppText>
                  {isSelected ? (
                    <Ionicons name="checkmark-circle" size={26} color={theme.colors.primary} accessible={false} />
                  ) : null}
                </Pressable>
              );
            }}
          />
          <View style={styles.actions}>
            <View style={styles.action}>
              <AppButton label="Annuler" variant="outline" onPress={close} />
            </View>
            <View style={styles.action}>
              <AppButton label="Confirmer" icon="checkmark" onPress={confirm} disabled={draftId === null} />
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  modal: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.md, gap: theme.spacing.md },
  header: { gap: theme.spacing.xs },
  list: { paddingVertical: theme.spacing.xs },
  separator: { height: theme.spacing.sm },
  row: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: theme.radii.small,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  selectedRow: { backgroundColor: theme.colors.selected, borderColor: theme.colors.primary, borderWidth: 2 },
  rowLabel: { flex: 1 },
  selectedLabel: { fontWeight: '700' },
  pressed: { opacity: 0.65 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  action: { flexGrow: 1, flexBasis: 140 },
});
