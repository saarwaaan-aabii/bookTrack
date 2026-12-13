import * as Yup from 'yup';
import { genreIds } from '../data/genres';
import { MAX_PAGES, MIN_PAGES, parsePages } from '../utils/parsePages';

export const TITLE_MAX = 100;
export const AUTHOR_MAX = 80;
export const SUMMARY_MAX = 1000;

// Contrat de validation du formulaire livre (création ET modification).
export const bookSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required('Saisissez le titre du livre.')
    .max(TITLE_MAX, `Le titre ne doit pas dépasser ${TITLE_MAX} caractères.`),
  author: Yup.string()
    .trim()
    .required("Saisissez le nom de l'auteur.")
    .min(2, "Le nom de l'auteur doit contenir au moins 2 caractères.")
    .max(AUTHOR_MAX, `Le nom de l'auteur ne doit pas dépasser ${AUTHOR_MAX} caractères.`),
  pages: Yup.string()
    .required('Saisissez le nombre de pages.')
    .test(
      'valid-pages',
      `Saisissez un nombre entier entre ${MIN_PAGES} et ${MAX_PAGES}.`,
      value => parsePages(value ?? '') !== null,
    ),
  summary: Yup.string()
    .trim()
    .max(SUMMARY_MAX, `Le résumé ne doit pas dépasser ${SUMMARY_MAX} caractères.`),
  genreId: Yup.string()
    .required('Choisissez un genre.')
    .oneOf(genreIds, 'Choisissez un genre de la liste.'),
  isRead: Yup.boolean().required(),
});
