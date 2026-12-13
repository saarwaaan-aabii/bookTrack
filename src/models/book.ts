// Modèle de données : un livre tel qu'il est stocké dans l'application.
export type Book = {
  id: string;
  title: string;
  author: string;
  pages: number;
  summary: string;
  genreId: string;
  isRead: boolean;
};

// Valeurs éditables du formulaire : les champs texte restent des chaînes
// (le TextInput renvoie toujours une chaîne), la conversion se fait à la soumission.
export type BookFormValues = {
  title: string;
  author: string;
  pages: string;
  summary: string;
  genreId: string;
  isRead: boolean;
};

export type ReadFilter = 'all' | 'read' | 'unread';
