import type { Book } from '../models/book';

// Données d'exemple : l'application est démontrable immédiatement.
export const sampleBooks: readonly Book[] = [
  {
    id: 'book-1', title: "L'Étranger", author: 'Albert Camus', pages: 184, genreId: 'novel', isRead: true,
    summary: "Meursault, employé de bureau à Alger, traverse les événements avec une indifférence qui finit par le condamner.",
  },
  {
    id: 'book-2', title: 'Dune', author: 'Frank Herbert', pages: 896, genreId: 'scifi', isRead: false,
    summary: "Sur la planète désertique Arrakis, Paul Atréides se retrouve au cœur d'une lutte pour l'épice, la ressource la plus précieuse de l'univers.",
  },
  {
    id: 'book-3', title: "La Communauté de l'anneau", author: 'J.R.R. Tolkien', pages: 544, genreId: 'fantasy', isRead: true,
    summary: "Frodon hérite d'un anneau dangereux et quitte la Comté avec ses compagnons pour tenter de le détruire.",
  },
  {
    id: 'book-4', title: "Le Crime de l'Orient-Express", author: 'Agatha Christie', pages: 256, genreId: 'crime', isRead: false,
    summary: "Un train bloqué par la neige, un passager assassiné et douze suspects : Hercule Poirot mène l'enquête.",
  },
  {
    id: 'book-5', title: 'Sapiens', author: 'Yuval Noah Harari', pages: 512, genreId: 'essay', isRead: true,
    summary: "Une histoire de l'humanité, des chasseurs-cueilleurs aux révolutions agricole, scientifique et industrielle.",
  },
  {
    id: 'book-6', title: 'Persepolis', author: 'Marjane Satrapi', pages: 352, genreId: 'comics', isRead: false,
    summary: "Le récit autobiographique en bande dessinée d'une enfance à Téhéran pendant la révolution islamique.",
  },
];
