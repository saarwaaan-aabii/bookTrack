import { Platform, StyleSheet } from 'react-native';
import { theme } from './theme';

// Styles partagés : les « briques » visuelles répétées dans plusieurs composants.
// Un composant les réutilise avec ...commonStyles.xxx au lieu de les redéclarer.
export const commonStyles = StyleSheet.create({
  // Ligne horizontale centrée (icône + texte, etc.).
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.ms },
  // Zone de texte qui prend la place restante et peut se rétrécir.
  fill: { flex: 1, minWidth: 0 },
  // Carte : fond clair, bordure fine, grands coins arrondis.
  card: {
    padding: theme.spacing.md,
    borderRadius: theme.radii.card,
    borderWidth: theme.borders.thin,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  // Contour d'un contrôle de formulaire (champ texte, déclencheur du picker).
  field: {
    minHeight: theme.sizes.input,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radii.small,
    borderWidth: theme.borders.thin,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  // État d'erreur d'un contrôle : bordure épaisse + fond teinté (pas seulement la couleur).
  fieldError: {
    borderColor: theme.colors.danger,
    borderWidth: theme.borders.thick,
    backgroundColor: theme.colors.dangerSurface,
  },
  // Ligne encadrée (ligne du Switch, ligne de genre dans la modale).
  tile: {
    minHeight: theme.sizes.tile,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.ms,
    padding: theme.spacing.ms,
    borderRadius: theme.radii.small,
    borderWidth: theme.borders.thin,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  // Retour visuel quand on appuie sur un élément.
  pressed: { opacity: theme.opacity.pressed },
  // Rangée de boutons qui passe à la ligne si l'écran est étroit.
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.ms },
  action: { flexGrow: 1, flexBasis: theme.sizes.actionMinWidth },
  // Ombres : iOS utilise shadow*, Android utilise elevation (d'où Platform.select).
  shadowCard: Platform.select({
    ios: { shadowColor: theme.colors.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4 },
    android: { elevation: 2 },
    default: {},
  }),
  shadowFloating: Platform.select({
    ios: { shadowColor: theme.colors.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 6 },
    android: { elevation: 6 },
    default: {},
  }),
  // Espace entre deux éléments d'une liste.
  separator: { height: theme.spacing.ms },
});
