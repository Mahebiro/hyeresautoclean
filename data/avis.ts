// ============================================================================
// AVIS CLIENTS — section « Avis » (juste après « Réalisations »)
// ----------------------------------------------------------------------------
// Pour ajouter un avis : copiez un bloc { ... } ci-dessous et remplacez les
// valeurs. Pour en retirer un : supprimez son bloc.
//
//   texte    : le texte de l'avis, tel que publié par le client
//   prenom   : prénom affiché (et initiale du nom, si vous le souhaitez)
//   ville    : facultatif — mettez null si vous ne la connaissez pas
//   formule  : facultatif — "Essentiel", "Confort" ou null
//   note     : de 1 à 5
//   date     : mois de l'intervention ou de l'avis (texte libre)
//   verifie  : true pour un vrai avis publié par un client. Tant que
//              verifie vaut false, l'avis s'affiche avec un badge « Exemple »
//              (à n'utiliser que pour des tests, jamais en ligne).
//
// La note moyenne et le nombre d'avis affichés sont calculés automatiquement.
// Les textes sont ceux publiés par les clients : ils ne sont pas modifiés.
// ============================================================================

export type FormuleAvis = "Essentiel" | "Confort";

export interface Avis {
  id: string;
  texte: string;
  prenom: string;
  ville: string | null;
  formule: FormuleAvis | null;
  note: 1 | 2 | 3 | 4 | 5;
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

// Ordre : les avis qui parlent de propreté, ponctualité et service à
// domicile passent en premier, avant ceux qui disent "comme neuf" ou
// "impeccable" (voir la demande de réorganisation). Le texte de chacun
// reste strictement inchangé.
export const avis: Avis[] = [
  {
    id: "stephanie",
    texte:
      "Prestation au top ! Ponctualité, efficacité et discrétion : tout est parfait. Travail soigné et professionnel. Je recommande à 100 %.",
    prenom: "Stéphanie H.",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Octobre 2026",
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
    id: "caroline",
    texte:
      "Le service est au top !! Le nettoyage est de qualité et Mahé est très à l'écoute !! JE RECOMMANDE !!",
    prenom: "Caroline B.",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Septembre 2026",
    verifie: true,
  },
  {
    id: "geoffrey",
    texte: "Très content de la prestation de Mahé, il a tout le matos travaille soigneusement. Je recommande.",
    prenom: "Geoffrey M.",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Octobre 2026",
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
    id: "marilyne",
    texte:
      "L'habitacle de ma voiture était en bien piteux état après la saison estivale : beaucoup de sable, d'épines de pin… tout ce qu'il est fastidieux de nettoyer et d'enlever. Je l'ai retrouvé comme neuf. Je suis très satisfaite de la prestation. Mahé est un jeune homme sérieux et méticuleux. Je recommande !",
    prenom: "Marilyne C.",
    ville: null,
    formule: null,
    note: 4,
    source: "Google",
    date: "Septembre 2026",
    verifie: true,
  },
  {
    id: "julien",
    // Texte coupé dans la capture d'écran fournie : à compléter avec la fin
    // de l'avis publié sur Google (« … très bon rapport qualité-prix et … »).
    texte:
      "Super expérience ! Le travail est vraiment propre et minutieux, ma voiture est ressortie comme neuve. Le service à domicile est un vrai plus, c'est pratique et très professionnel. On voit qu'ils prennent le temps de bien faire les choses et les finitions sont au rendez-vous.",
    prenom: "Julien T.",
    ville: null,
    formule: null,
    note: 5,
    source: "Google",
    date: "Septembre 2026",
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

/** Note moyenne (une décimale), ou null s'il n'y a aucun avis. */
export function noteMoyenne(liste: Avis[] = avis): number | null {
  if (liste.length === 0) return null;
  const somme = liste.reduce((total, a) => total + a.note, 0);
  return Math.round((somme / liste.length) * 10) / 10;
}
