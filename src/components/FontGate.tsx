import type { PropsWithChildren } from 'react';
import { useFonts } from 'expo-font';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';

// Charge la police des icônes (Ionicons) avant d'afficher l'application.
const iconFonts = { Ionicons: require('@react-native-vector-icons/ionicons/fonts/Ionicons.ttf') };

export default function FontGate({ children }: PropsWithChildren) {
  const [loaded, error] = useFonts(iconFonts);
  if (error) {
    return <View style={styles.status}><Text>Impossible de charger les icônes. Relancez l’application.</Text></View>;
  }
  if (!loaded) {
    return (
      <View style={styles.status}>
        <ActivityIndicator color={theme.colors.primary} />
        <Text>Chargement…</Text>
      </View>
    );
  }
  return <>{children}</>;
}

const styles = StyleSheet.create({
  status: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
});
