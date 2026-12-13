import { useFormikContext } from 'formik';
import AppButton from '../AppButton';
import type { IconName } from '../Icon';

// Bouton de soumission relié au contexte Formik : bloque les doubles envois pendant la soumission.
// Il n'est PAS désactivé à cause des erreurs : un essai de soumission révèle toutes les erreurs.
export default function SubmitButton({ label, icon }: { label: string; icon?: IconName }) {
  const { handleSubmit, isSubmitting } = useFormikContext();
  return (
    <AppButton
      label={isSubmitting ? 'Enregistrement…' : label}
      icon={icon}
      disabled={isSubmitting}
      onPress={() => handleSubmit()}
    />
  );
}
