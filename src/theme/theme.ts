// Jetons de design partagés : toutes les couleurs, espacements et rayons de l'app.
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
    onPrimary: '#ffffff',
    read: '#1f6b45',
    unread: '#8a5a12',
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radii: { small: 8, card: 16, pill: 999 },
} as const;
