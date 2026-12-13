import { Platform, StyleSheet, Text, type TextProps } from 'react-native';
import { typography, type TypographyVariant } from '../theme/typography';
import { theme } from '../theme/theme';

export type AppTextProps = TextProps & { variant?: TypographyVariant };

// Texte de l'app : base + variante + style de l'appelant (le dernier gagne).
// Les props natives (accessibilité, numberOfLines...) sont transmises ; la mise à l'échelle des polices reste active.
export default function AppText({ variant = 'body', children, style, ...props }: AppTextProps) {
  return <Text {...props} style={[styles.base, typography[variant], style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  base: {
    color: theme.colors.text,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif', default: 'sans-serif' }),
  },
});
