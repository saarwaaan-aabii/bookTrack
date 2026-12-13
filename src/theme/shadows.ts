import { Platform, type ViewStyle } from 'react-native';
import { theme } from './theme';

// Ombres de la charte. iOS et Android ne les écrivent pas pareil, d'où Platform.select.
function shadow(height: number, opacity: number, radius: number, elevation: number): ViewStyle {
  return Platform.select<ViewStyle>({
    ios: {
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height },
      shadowOpacity: opacity,
      shadowRadius: radius,
    },
    android: { elevation },
    default: {},
  });
}

export const shadows = {
  card: shadow(2, 0.08, 4, 2), // cartes de la liste
  floating: shadow(4, 0.25, 6, 6), // bouton flottant « + »
};
