// ============================================================================
// AVIS CLIENTS — section « Avis » (juste après « Réalisations »)
// ----------------------------------------------------------------------------
// Pour ajouter un avis : copiez un bloc { ... } ci-dessous et remplacez les
// valeurs. Pour en retirer un : supprimez son bloc.
//
//   texte    : le texte de l'avis, tel que publié par le client (mot pour
//              mot : jamais corrigé ni complété). Tant qu'il commence par
//              "[", l'avis existe dans ce fichier mais ne s'affiche PAS en
//              ligne (voir le filtre dans components/Avis.tsx) — le temps
//              de recevoir le texte complet.
//   prenom   : prénom affiché (et initiale du nom, si vous le souhaitez)
//   ville    : facultatif — mettez null si vous ne la connaissez pas
//   formule  : facultatif — "Essentiel", "Confort" ou null
//   note     : de 1 à 5, UNIQUEMENT si la note réelle de cet avis précis est
//              confirmée. Laissez undefined sinon : aucune étoile ne
//              s'affiche sur la carte plutôt qu'une note inventée.
//   date     : mois de l'intervention ou de l'avis (texte libre)
//   verifie  : true pour un vrai avis publié par un client. Tant que
//              verifie vaut false, l'avis s'affiche avec un badge « Exemple »
//              (à n'utiliser que pour des tests, jamais en ligne).
// ============================================================================

export type FormuleAvis = "Essentiel" | "Confort";

export interface Avis {
  id: string;
  texte: string;
  prenom: string;
  ville: string | null;
  formule: FormuleAvis | null;
  note?: 1 | 2 | 3 | 4 | 5;
  source: "Google";
  date: string;
  verifie: boolean;
}

// Lien du bouton « Voir tous les avis sur Google ».
// À REMPLACER par le lien de votre fiche Google (dans Google Maps : votre
// fiche → « Partager » → « Copier le lien »), en gardant les guillemets.
// Tant que ce n'est pas fait, le bouton lance une recherche Google Maps sur
// le nom de l'entreprise.
export const lienAvisGoogle = "[URL AVIS GOOGLE]";

// Note moyenne affichée en haut de la section (ex : 4.8). Chiffre à
// confirmer : contrairement à avis[].note (propre à chaque avis), celle-ci
// n'est plus calculée automatiquement, pour ne jamais afficher une moyenne
// fausse tant que les notes des 3 nouveaux avis ne sont pas connues. Tant
// qu'elle vaut null, seul le nombre d'avis s'affiche (sans note chiffrée).
export const noteGoogleConfirmee: number | null = null;

// Ordre d'affichage voulu : Stéphanie, Marilyne puis Daniel en premier
// (visibles sans défiler), ensuite les autres avis.
export const avis: Avis[] = [
  {
    id: "stephanie",
    texte:
      "Prestation au top ! Ponctualité, efficacité et discrétion : tout est parfait. Travail soigné et professionnel. Je recommande à 100 %",
    prenom: "Stéphanie H.",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Octobre 2026",
    verifie: true,
  },
  {
    id: "marilyne",
    // Texte signalé comme coupé : en attente du texte complet avant
    // affichage (voir le filtre dans components/Avis.tsx).
    texte: "[TEXTE COMPLET À COLLER]",
    prenom: "Marilyne C.",
    ville: null,
    formule: null,
    note: 4,
    source: "Google",
    date: "Septembre 2026",
    verifie: true,
  },
  {
    id: "daniel",
    texte: "Non seulement Mahé est très agréable mais c'est un excellent professionnel du nettoyage !!! encore Merci...",
    prenom: "Daniel V.",
    ville: null,
    formule: null,
    source: "Google",
    date: "Décembre 2026",
    verifie: true,
  },
  {
    id: "velothonym",
    // Texte signalé comme coupé : en attente du texte complet avant
    // affichage (voir le filtre dans components/Avis.tsx).
    texte: "[TEXTE COMPLET À COLLER]",
    prenom: "velothonym",
    ville: null,
    formule: null,
    source: "Google",
    date: "Décembre 2026",
    verifie: true,
  },
  {
    id: "brigitte",
    // Texte signalé comme coupé : en attente du texte complet avant
    // affichage (voir le filtre dans components/Avis.tsx).
    texte: "[TEXTE COMPLET À COLLER]",
    prenom: "Brigitte M.",
    ville: null,
    formule: null,
    source: "Google",
    date: "Octobre 2026",
    verifie: true,
  },
  {
    id: "geoffrey",
    texte: "Très content de la prestation de Mahé, il a tout le matos travaille soigneusement. Je recommande",
    prenom: "Geoffrey M.",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Octobre 2026",
    verifie: true,
  },
  {
    id: "aude",
    texte: "Nettoyage de ma voiture impeccable. Jeune homme sérieux et appliqué. Je recommande.",
    prenom: "Aude D.",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Septembre 2026",
    verifie: true,
  },
  {
    id: "julien",
    // Texte signalé comme coupé : en attente du texte complet avant
    // affichage (voir le filtre dans components/Avis.tsx).
    texte: "[TEXTE COMPLET À COLLER]",
    prenom: "Julien T.",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Septembre 2026",
    verifie: true,
  },
  {
    id: "solene",
    texte: "Service très professionnel et super efficace! Ma voiture est comme neuve ! Merci beaucoup !!",
    prenom: "Solene F.",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Septembre 2026",
    verifie: true,
  },
  {
    id: "mathias",
    texte:
      "J'ai laissé ma voiture à 12h00 à Mahe et je suis revenu à 15h00, la voiture était niquel et Mahe est très professionnel. N'hésitez pas!",
    prenom: "Mathias",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Septembre 2026",
    verifie: true,
  },
  {
    id: "evan",
    texte: "Bien",
    prenom: "Evan B.",
    ville: null,
    formule: null,
    note: 4,
    source: "Google",
    date: "Septembre 2026",
    verifie: true,
  },
  {
    id: "caroline",
    texte: "Le service est au top !! Le nettoyage est de qualité et Mahé est très à l'écoute !! JE RECOMMANDE !!",
    prenom: "Caroline B.",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Septembre 2026",
    verifie: true,
  },

  // Modèle à copier pour un nouvel avis (À REMPLACER) :
  // {
  //   id: "prenom-unique",
  //   texte: "Le texte de l'avis…",
  //   prenom: "Prénom N.",
  //   ville: "Hyères",
  //   formule: "Confort",
  //   note: 5,
  //   source: "Google",
  //   date: "Octobre 2026",
  //   verifie: true,
  // },
];
