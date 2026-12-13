import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppText from '../components/AppText';
import FormPage from '../components/FormPage';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import AppForm from '../components/forms/AppForm';
import AppFormField from '../components/forms/AppFormField';
import AppFormPicker from '../components/forms/AppFormPicker';
import AppFormSwitch from '../components/forms/AppFormSwitch';
import ErrorMessage from '../components/forms/ErrorMessage';
import SubmitButton from '../components/forms/SubmitButton';
import { bookToFormValues, emptyBookValues, formValuesToBook } from '../logic/bookConversion';
import { AUTHOR_MAX, SUMMARY_MAX, TITLE_MAX, bookSchema } from '../logic/bookSchema';
import type { Book, BookFormValues } from '../models/book';
import { theme } from '../theme/theme';
import { createId } from '../utils/createId';
import { keepDigits } from '../utils/parsePages';

export type BookFormScreenProps = {
  book: Book | null; // null = création, sinon modification
  onCancel: () => void;
  onSave: (book: Book) => void;
};

// Un seul formulaire pour créer ET modifier : seules les valeurs initiales changent.
export default function BookFormScreen({ book, onCancel, onSave }: BookFormScreenProps) {
  const isEditing = book !== null;
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);
  const initialValues: BookFormValues = book ? bookToFormValues(book) : emptyBookValues;

  return (
    <Screen>
      <ScreenHeader
        title={isEditing ? 'Modifier le livre' : 'Ajouter un livre'}
        onBack={onCancel}
        backLabel="Annuler et revenir"
      />
      <FormPage>
        <AppText variant="caption">Les champs marqués d’un * sont obligatoires.</AppText>
        <AppForm<BookFormValues>
          initialValues={initialValues}
          validationSchema={bookSchema}
          onSubmit={(values, helpers) => {
            const saved = formValuesToBook(values, book?.id ?? createId());
            if (!saved) {
              setSubmitError('Le nombre de pages est invalide.');
              helpers.setSubmitting(false);
              return;
            }
            setSubmitError(undefined);
            helpers.setSubmitting(false);
            onSave(saved);
          }}>
          <View style={styles.fields}>
            <AppFormField
              name="title"
              label="Titre"
              required
              icon="book-outline"
              placeholder="Ex. : Le Petit Prince"
              maxLength={TITLE_MAX}
              autoCapitalize="sentences"
              returnKeyType="next"
            />
            <AppFormField
              name="author"
              label="Auteur"
              required
              icon="person-outline"
              placeholder="Ex. : Antoine de Saint-Exupéry"
              maxLength={AUTHOR_MAX}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
            />
            <AppFormField
              name="pages"
              label="Nombre de pages"
              required
              icon="document-text-outline"
              placeholder="Ex. : 320"
              keyboardType="number-pad"
              maxLength={5}
              formatValue={keepDigits}
              returnKeyType="done"
            />
            <AppFormPicker name="genreId" label="Genre" required />
            <AppFormSwitch name="isRead" label="Déjà lu" onText="Oui, ce livre est lu" offText="Non, il est à lire" />
            <AppFormField
              name="summary"
              label="Résumé / notes personnelles"
              placeholder="De quoi parle ce livre ? Qu'en avez-vous pensé ?"
              multiline
              maxLength={SUMMARY_MAX}
              showCharacterCount
            />
            <ErrorMessage error={submitError} visible={Boolean(submitError)} />
            <SubmitButton label={isEditing ? 'Enregistrer les modifications' : 'Ajouter le livre'} icon="save-outline" />
            <AppButton label="Annuler" variant="outline" onPress={onCancel} />
          </View>
        </AppForm>
      </FormPage>
    </Screen>
  );
}

const styles = StyleSheet.create({
  fields: { gap: theme.spacing.md },
});
