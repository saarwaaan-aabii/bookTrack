# BookTrack — Gestionnaire de bibliothèque personnelle

BookTrack est une application mobile **React Native + Expo + TypeScript** qui permet de gérer sa bibliothèque personnelle : ajouter des livres, les consulter, les modifier, les supprimer et suivre ceux qui sont déjà lus ou encore à lire.

**Utilisateur visé :** un lecteur qui veut garder une trace simple de ses livres (titre, auteur, genre, nombre de pages, statut de lecture et notes personnelles), sans compte ni connexion.

> Projet individuel final — modules M01 à M08. Pas de React Navigation, pas de backend, pas de persistance : les données vivent dans l'état React pendant la session.

---

## Captures d'écran

| Liste | Filtre « À lire » | Aucun résultat | Liste vide |
|---|---|---|---|
| ![Liste](docs/screenshots/01-liste.png) | ![Filtre](docs/screenshots/02-filtre-a-lire.png) | ![Aucun résultat](docs/screenshots/03-aucun-resultat.png) | ![Liste vide](docs/screenshots/11-liste-vide.png) |

| Détail | Modifier (pré-rempli) | Picker modal | Nouveau livre enregistré |
|---|---|---|---|
| ![Détail](docs/screenshots/04-detail.png) | ![Modifier](docs/screenshots/05-modifier-prerempli.png) | ![Picker](docs/screenshots/06-picker-modal.png) | ![Détail nouveau](docs/screenshots/10-detail-nouveau.png) |

| Erreurs (champs vides) | Erreurs (valeurs invalides) | Formulaire valide |
|---|---|---|
| ![Erreurs](docs/screenshots/07-formulaire-erreurs.png) | ![Erreurs valeurs](docs/screenshots/08-erreurs-valeurs.png) | ![Valide](docs/screenshots/09-formulaire-valide.png) |

---

## Installation et lancement

Prérequis : **Node.js 24** (voir `.nvmrc`), npm, et l'application **Expo Go** (SDK 58) sur le téléphone, ou un émulateur Android / simulateur iOS.

```bash
git clone https://github.com/saarwaaan-aabii/booktrack.git
cd booktrack
npm ci
npx expo start
```

Ensuite : scanner le QR code avec Expo Go (Android) ou l'appareil photo (iOS), ou appuyer sur `a` (émulateur Android) / `i` (simulateur iOS).

Vérifications :

```bash
npx tsc --noEmit   # typage TypeScript
npx expo lint      # ESLint (config Expo)
```

---

## Fonctionnalités

### Exigences obligatoires
- **3 écrans** : liste de la collection, détail d'un livre, formulaire d'ajout / modification.
- **FlatList** pour la collection (`keyExtractor`, séparateurs, `ListEmptyComponent`).
- **CRUD complet** : ajout, modification et suppression ; la liste se met à jour immédiatement.
- **Données d'exemple** : 6 livres chargés au démarrage.
- **État vide** : message + bouton « Recharger les exemples » quand la bibliothèque est vide.
- **Navigation par état** (`useState` + union discriminée `Route` dans `App.tsx`), sans React Navigation.
- **Formulaire Formik + Yup** avec :
  - champs texte : titre, auteur ;
  - champ numérique : nombre de pages (clavier numérique, caractères non numériques retirés à la saisie, validation stricte entier entre 1 et 10 000) ;
  - champ multiligne : résumé / notes personnelles (compteur de caractères) ;
  - **picker personnalisé dans une Modal** : choix du genre ;
  - **Switch contrôlé** : « Déjà lu ».
- **Mode édition pré-rempli** : tous les champs reprennent les valeurs du livre.
- **Picker avec confirmation** : toucher un genre ne fait que le *présélectionner* ; la valeur du formulaire change seulement après « Confirmer ». « Annuler », le bouton retour Android ou la fermeture de la Modal conservent la valeur précédente.

### Extensions optionnelles réalisées
- **Recherche** par titre ou auteur (insensible à la casse).
- **Filtres** Tous / Lus / À lire (puces avec rôle `radio`).
- **Confirmation de suppression** (`Alert.alert` ; `window.confirm` sur le web).
- Statistiques dans l'en-tête (« 6 livres · 3 lus »), compteur de résultats, bouton « Réinitialiser les filtres ».

---

## Architecture

```
App.tsx                      Navigation par état + branchement des actions CRUD
src/
├── screens/                 Écrans (composition uniquement)
│   ├── BookListScreen.tsx       Liste FlatList, recherche, filtres, bouton +
│   ├── BookDetailScreen.tsx     Détail, Modifier, Supprimer
│   └── BookFormScreen.tsx       Formulaire ajout / modification
├── components/              Composants réutilisables
│   ├── AppText, Icon, AppButton, AppTextInput, Screen, ScreenHeader
│   ├── BookCover, BookListItem, StatusBadge, InfoRow, EmptyState, FilterChips
│   ├── AppPicker, GenreModalPicker, FormPage, FontGate
│   └── forms/               Bibliothèque de formulaire (Formik)
│       ├── AppForm, AppFormField, AppFormPicker, AppFormSwitch
│       └── SubmitButton, ErrorMessage, FieldLabel
├── models/                  Types TypeScript (Book, BookFormValues, Genre, ReadFilter)
├── logic/                   Logique sans UI
│   ├── bookSchema.ts            Schéma Yup
│   ├── bookConversion.ts        Book ⇄ valeurs du formulaire
│   └── bookFilters.ts           Recherche + filtre lu / à lire
├── hooks/useBooks.ts        État de la collection (add / update / delete / restore)
├── data/                    Genres et livres d'exemple
├── utils/                   parsePages, createId, confirmAction
└── theme/                   Couleurs, espacements, rayons, typographie
```

### Gestion de l'état
- `useBooks()` possède le tableau de livres et expose des mises à jour **immuables** (`[newBook, ...books]`, `map`, `filter`).
- `App.tsx` possède la route courante : `{ name: 'list' }`, `{ name: 'detail', bookId }` ou `{ name: 'form', bookId | null }`. Le détail relit toujours le livre depuis la collection, donc il affiche directement la version modifiée.
- La recherche et le filtre sont un état local de l'écran liste.

### Validation
- Les valeurs du formulaire sont des chaînes (`pages: string`) ; la conversion en `Book` (`pages: number`) se fait seulement après validation, dans `formValuesToBook`.
- `parsePages` valide **toute** la chaîne (`/^\d+$/`, entier sûr, 1–10 000) avant `Number()`, et le schéma Yup réutilise cette même fonction.
- Les erreurs s'affichent **sous le champ concerné**, après que le champ a été touché, avec une icône et le préfixe « Erreur : » (pas seulement la couleur), une bordure plus épaisse et un fond teinté. La région est annoncée aux lecteurs d'écran (`accessibilityLiveRegion`).

### Accessibilité
- Toutes les zones tactiles font au moins **48 × 48** (boutons, puces, éléments de liste, bouton retour, bouton +).
- `accessibilityRole`, `accessibilityLabel`, `accessibilityHint` et `accessibilityState` (selected, checked, disabled) sur les éléments interactifs.
- Les éléments de liste annoncent une phrase complète (« Dune, de Frank Herbert. Science-fiction, 896 pages, à lire. »).
- Les icônes décoratives sont masquées aux lecteurs d'écran.
- Champs obligatoires signalés par « * » visuellement et par « obligatoire » dans le label accessible.

### Charte graphique (`src/theme/`)
Aucun composant n'écrit une couleur, une taille ou un espacement « en dur » : tout vient de la charte.

| Fichier | Contenu |
|---|---|
| `theme.ts` | **Jetons** : `colors` (vert bouteille, crème, or…), `spacing` (2 → 32), `radii`, `borders`, `sizes` (cible tactile 48, champ 52, bouton + 64…), `opacity` |
| `typography.ts` | Variantes de texte `title`, `subtitle`, `body`, `label`, `caption`, appliquées par `AppText` |
| `shadows.ts` | Ombres `card` et `floating`, écrites une fois avec `Platform.select` (iOS : `shadow*`, Android : `elevation`) |
| `commonStyles.ts` | **Styles partagés** : `card`, `field`, `fieldError`, `tile`, `row`, `fill`, `pressed`, `actions`, `separator` |

Exemple : la carte de la liste et les cartes du détail réutilisent `commonStyles.card` ; le champ texte et le déclencheur du picker partagent `commonStyles.field` et `commonStyles.fieldError`. Changer `theme.colors.primary` recolore toute l'application.

Autres règles : `SafeAreaView` sur tous les écrans, `KeyboardAvoidingView` sur le formulaire, composants en `PascalCase` (`AppButton.tsx`), utilitaires et logique en `camelCase` (`parsePages.ts`), composants génériques préfixés `App…` comme dans DoneWithIt.

---

## Dépendances principales
`expo` ~58, `react-native` 0.88, `typescript`, `formik`, `yup`, `@react-native-vector-icons/ionicons`, `react-native-safe-area-context`, `expo-status-bar`.
