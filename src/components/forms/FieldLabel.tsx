import AppText from '../AppText';
import { theme } from '../../theme/theme';

// Libellé visible et persistant au-dessus de chaque contrôle (le placeholder ne suffit pas).
export default function FieldLabel({ label, required = false }: { label: string; required?: boolean }) {
  return (
    <AppText variant="label" accessibilityElementsHidden importantForAccessibility="no">
      {label}
      {required ? <AppText variant="label" style={{ color: theme.colors.danger }}> *</AppText> : null}
    </AppText>
  );
}
