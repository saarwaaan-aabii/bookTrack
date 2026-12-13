import { Formik, type FormikConfig } from 'formik';

export type AppFormProps<Values extends object> = Pick<
  FormikConfig<Values>,
  'initialValues' | 'onSubmit' | 'validationSchema' | 'children'
>;

// Fournisseur Formik typé : les champs enfants lisent l'état via useFormikContext.
export default function AppForm<Values extends object>({ children, ...config }: AppFormProps<Values>) {
  return (
    <Formik<Values> {...config}>
      {context => (typeof children === 'function' ? children(context) : <>{children}</>)}
    </Formik>
  );
}
