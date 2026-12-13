import { Alert, Platform } from 'react-native';

// Demande une confirmation avant une action destructrice.
// Sur mobile : Alert natif (Annuler / action). Sur le web, Alert.alert ne gère pas
// les boutons, on utilise donc la boîte de confirmation du navigateur.
export function confirmAction(title: string, message: string, confirmLabel: string, onConfirm: () => void) {
  if (Platform.OS === 'web') {
    if (globalThis.confirm?.(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Annuler', style: 'cancel' },
    { text: confirmLabel, style: 'destructive', onPress: onConfirm },
  ]);
}
