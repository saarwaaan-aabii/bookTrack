// CHARTE GRAPHIQUE BookTrack : la seule source des valeurs de style.
// Aucun écran ni composant ne doit écrire une couleur, une taille ou un espacement « en dur » :
// il les lit ici. Changer une valeur ici la change dans toute l'application.
export const theme = {
  colors: {
    primary: '#1f4d3a', // vert bouteille (identité BookTrack)
    secondary: '#7a5a2b', // brun reliure
    accent: '#b5893a', // doré
    background: '#f7f3ea', // papier crème
    surface: '#fffdf8',
    text: '#23302a',
    muted: '#5d6b63',
    border: '#d6cfc0',
    danger: '#a3302b',
    dangerSurface: '#fbecea',
    selected: '#e3efe7',
    onPrimary: '#ffffff', // texte sur fond vert
    onPrimaryMuted: '#dfe9e3', // texte secondaire sur fond vert
    read: '#1f6b45',
    unread: '#8a5a12',
    switchOff: '#b8b2a5',
    pressedOverlay: 'rgba(255,255,255,0.15)',
    coverSpine: 'rgba(0,0,0,0.25)',
    shadow: '#000000',
  },
  // Échelle d'espacements (padding, margin, gap).
  spacing: { xxs: 2, xs: 4, sm: 8, ms: 12, md: 16, lg: 24, xl: 32 },
  radii: { cover: 6, small: 8, card: 16, pill: 999 },
  borders: { thin: 1, thick: 2 },
  // Tailles minimales : la cible tactile de 48 est une exigence d'accessibilité.
  sizes: {
    touchTarget: 48,
    header: 56,
    input: 52,
    tile: 64,
    listItem: 72,
    fab: 64,
    multilineInput: 120,
    actionMinWidth: 140,
  },
  opacity: { pressed: 0.65, disabled: 0.45 },
} as const;
