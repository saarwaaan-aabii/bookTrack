import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

// Page défilante qui reste utilisable clavier ouvert (le champ actif reste visible).
export default function FormPage({ children }: { children: ReactNode }) {
  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.content}>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flexGrow: 1, padding: theme.spacing.md, gap: theme.spacing.md, paddingBottom: theme.spacing.xl },
});
