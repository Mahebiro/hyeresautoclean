// ============================================================================
// PAGES VILLE — /nettoyage-voiture-[slug]
// ----------------------------------------------------------------------------
// Chaque entrée alimente une page dédiée (voir app/nettoyage-voiture-*/page.tsx
// et components/VillePage.tsx). Pour ajouter une ville : copiez un bloc,
// adaptez le texte (300-400 mots, propre à cette ville, sans fait inventé),
// puis créez le dossier de route correspondant.
// ============================================================================

export interface Ville {
  slug: string;
  nom: string;
  /** Titre de page (balise <title>), unique par ville. */
  metaTitle: string;
  /** Meta description unique, ≤ 155 caractères. */
  metaDescription: string;
  /** Titre H1 de la page, unique par ville. */
  h1: string;
  /** Chapô affiché juste sous le H1. */
  intro: string;
  /** Paragraphes du corps de page (texte original, 300-400 mots au total). */
  paragraphes: string[];
}

export const villes: Ville[] = [
  {
    slug: "toulon",
    nom: "Toulon",
    metaTitle: "Nettoyage intérieur voiture à domicile à Toulon | Hyères Auto Clean",
    metaDescription: "Nettoyage intérieur auto à domicile à Toulon et son agglomération. Dès 59 €, déplacement gratuit, 7j/7 de 7h à 19h.",
    h1: "Nettoyage intérieur de voiture à domicile à Toulon",
    intro:
      "Je me déplace directement chez vous, sur votre lieu de travail ou à proximité de la rade de Toulon, pour nettoyer l'intérieur de votre véhicule pendant que vous vaquez à vos occupations.",
    paragraphes: [
      "À Toulon, entre les trajets domicile-travail, le stationnement parfois compliqué dans l'hypercentre et le rythme de l'agglomération, trouver le temps d'emmener sa voiture chez un professionnel n'est pas toujours simple. C'est pour cette raison que je propose un nettoyage intérieur automobile directement à domicile, sur votre parking ou devant chez vous, à Toulon comme dans les communes voisines.",
      "Je propose deux formules. La formule Essentiel (59 €, 1h15 à 1h30) comprend l'aspiration complète de l'habitacle, le nettoyage des plastiques, des tapis et moquettes, des vitres intérieures et du coffre — les sièges ne sont pas inclus. La formule Confort (89 €, 2h à 2h30) reprend tout le contenu de l'Essentiel et ajoute le nettoyage des sièges, pour un habitacle entièrement traité. Selon l'état du véhicule, un supplément peut s'appliquer (poils d'animaux, véhicule très sale, traitement protection plastiques ou céramique cuir) : je vous l'annonce toujours avant de commencer.",
      "Le déplacement est gratuit à Toulon et dans les communes alentour, et j'interviens tous les jours de 7h à 19h, y compris le week-end. Vous pouvez réserver directement en ligne en choisissant votre formule et votre créneau, ou m'envoyer une photo de votre véhicule sur WhatsApp si vous souhaitez une estimation avant de réserver.",
      "Je reste honnête sur ce que je propose : un nettoyage intérieur complet pour un habitacle propre et agréable au quotidien, pas un detailing ni une rénovation. Les taches très incrustées ne sont pas garanties, et je ne fais pas de nettoyage extérieur ni de lustrage de carrosserie. Si votre besoin dépasse ce cadre, je vous le dirai simplement avant l'intervention.",
    ],
  },
  {
    slug: "la-garde",
    nom: "La Garde",
    metaTitle: "Nettoyage intérieur voiture à domicile à La Garde | Hyères Auto Clean",
    metaDescription: "Nettoyage intérieur auto à domicile à La Garde (Var). Dès 59 €, déplacement gratuit, 7j/7 de 7h à 19h.",
    h1: "Nettoyage intérieur de voiture à domicile à La Garde",
    intro:
      "Résidents, étudiants ou salariés à La Garde : je viens nettoyer l'intérieur de votre véhicule directement là où il est garé, sans que vous ayez à vous déplacer.",
    paragraphes: [
      "La Garde est une commune résidentielle et étudiante, juste à côté de Toulon, avec un campus universitaire qui amène beaucoup d'allers-retours en voiture. Entre les trajets réguliers, le parking du campus ou de la zone commerciale et le temps libre qui manque, le nettoyage intérieur de la voiture passe souvent après tout le reste. Je propose donc d'intervenir directement chez vous, à La Garde, pour vous éviter ce détour.",
      "Deux formules sont proposées. La formule Essentiel (59 €, 1h15 à 1h30) couvre l'aspiration complète de l'habitacle, les plastiques, les tapis et moquettes, les vitres intérieures et le coffre, sans les sièges. La formule Confort (89 €, 2h à 2h30) reprend tout l'Essentiel et ajoute le nettoyage des sièges. Des suppléments existent pour les cas particuliers (poils d'animaux, véhicule très sale, traitement protection plastiques ou céramique cuir), toujours annoncés avant le début de l'intervention.",
      "Le déplacement est gratuit à La Garde et aux alentours, et j'interviens tous les jours de 7h à 19h. La réservation se fait en ligne, en choisissant votre formule et votre créneau ; vous pouvez aussi m'envoyer une photo de l'intérieur de votre véhicule sur WhatsApp pour avoir une estimation rapide.",
      "Mon objectif est un intérieur propre et agréable à retrouver au quotidien, pas un résultat de detailing ou de rénovation. Les taches incrustées ne sont pas garanties, et je ne propose ni nettoyage extérieur ni lustrage de carrosserie : uniquement du nettoyage intérieur, fait sérieusement.",
    ],
  },
  {
    slug: "la-crau",
    nom: "La Crau",
    metaTitle: "Nettoyage intérieur voiture à domicile à La Crau | Hyères Auto Clean",
    metaDescription: "Nettoyage intérieur auto à domicile à La Crau (Var). Dès 59 €, déplacement gratuit, 7j/7 de 7h à 19h.",
    h1: "Nettoyage intérieur de voiture à domicile à La Crau",
    intro:
      "À La Crau, entre la plaine agricole et les trajets vers Hyères ou Toulon, la voiture encaisse vite poussière et terre. Je viens la nettoyer directement chez vous.",
    paragraphes: [
      "La Crau est une commune plus étendue qu'il n'y paraît, avec une grande partie agricole et des trajets souvent plus longs vers Hyères ou Toulon pour le travail ou les courses. Entre la terre, la poussière des chemins et le sable ramené des sorties à la plage, l'intérieur d'une voiture s'encrasse vite. Plutôt que de vous demander de venir jusqu'à un local, je me déplace chez vous, à La Crau, avec tout mon matériel.",
      "J'y propose les deux mêmes formules que partout ailleurs. La formule Essentiel (59 €, 1h15 à 1h30) : aspiration complète de l'habitacle, plastiques, tapis et moquettes, vitres intérieures et coffre, sans les sièges. La formule Confort (89 €, 2h à 2h30) : tout le contenu de l'Essentiel, plus le nettoyage des sièges. Si le véhicule est particulièrement sale ou qu'il y a des poils d'animaux, un supplément peut s'appliquer ; je vous le précise toujours avant de commencer, sur place ou par photo via WhatsApp.",
      "Le déplacement est gratuit à La Crau et dans les communes voisines, et j'interviens tous les jours de 7h à 19h. La réservation se fait en ligne en quelques minutes : vous choisissez votre formule, vos éventuels suppléments, puis votre créneau.",
      "Je reste clair sur ce que j'offre : un nettoyage intérieur complet, pour un habitacle propre et agréable, pas un detailing. Les taches très incrustées dans les textiles ne sont pas garanties, et je ne fais pas de nettoyage extérieur ni de lustrage de carrosserie.",
    ],
  },
  {
    slug: "la-londe-les-maures",
    nom: "La Londe-les-Maures",
    metaTitle: "Nettoyage intérieur voiture à domicile à La Londe-les-Maures | Hyères Auto Clean",
    metaDescription: "Nettoyage intérieur auto à domicile à La Londe-les-Maures (Var). Dès 59 €, déplacement gratuit, 7j/7.",
    h1: "Nettoyage intérieur de voiture à domicile à La Londe-les-Maures",
    intro:
      "Entre plages et vignobles, les voitures à La Londe-les-Maures accumulent vite sable, crème solaire et poussière. Je viens les nettoyer directement chez vous.",
    paragraphes: [
      "La Londe-les-Maures est une commune du littoral varois, connue pour ses plages et ses vignobles, entre Hyères et Le Lavandou. L'été, le sable et la crème solaire s'invitent vite dans l'habitacle après une journée de plage ; le reste de l'année, c'est plutôt la poussière et les trajets réguliers qui s'accumulent. Dans les deux cas, je me déplace directement chez vous, à La Londe-les-Maures, pour nettoyer l'intérieur de votre véhicule sans que vous ayez à vous organiser pour l'emmener ailleurs.",
      "Deux formules sont disponibles. L'Essentiel (59 €, 1h15 à 1h30) comprend l'aspiration complète de l'habitacle, le nettoyage des plastiques, des tapis et moquettes, des vitres intérieures et du coffre, sans les sièges. La Confort (89 €, 2h à 2h30) reprend tout le contenu de l'Essentiel et ajoute le nettoyage des sièges — recommandée si le sable ou le sel se sont incrustés dans les textiles. Des suppléments existent pour les cas particuliers (véhicule très sale, poils d'animaux, traitements plastiques ou cuir), toujours annoncés avant l'intervention.",
      "Le déplacement est gratuit à La Londe-les-Maures et dans les communes alentour, et j'interviens tous les jours de 7h à 19h, y compris pendant la période estivale. Vous pouvez réserver en ligne directement, ou m'envoyer une photo de votre véhicule sur WhatsApp pour une estimation avant de réserver.",
      "Mon objectif reste le même partout : un intérieur propre et agréable, pas une promesse de résultat « comme neuf ». Les taches incrustées ne sont pas garanties et je ne fais ni detailing, ni nettoyage extérieur, ni lustrage de carrosserie — uniquement du nettoyage intérieur automobile, fait sérieusement.",
    ],
  },
];

export function getVilleBySlug(slug: string): Ville | undefined {
  return villes.find((v) => v.slug === slug);
}

/** Fil d'Ariane (affichage ET données structurées) d'une page ville. */
export function villeBreadcrumbItems(ville: Ville) {
  return [
    { label: "Accueil", href: "/" },
    { label: "Zone d'intervention", href: "/zone-intervention" },
    { label: ville.nom },
  ];
}

/** Metadata Next.js (title, description, canonical, OG) pour une page ville. */
export function villeMetadata(ville: Ville) {
  const path = `/nettoyage-voiture-${ville.slug}`;
  return {
    title: ville.metaTitle,
    description: ville.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: ville.metaTitle,
      description: ville.metaDescription,
      url: path,
      type: "website" as const,
    },
    twitter: {
      card: "summary_large_image" as const,
      title: ville.metaTitle,
      description: ville.metaDescription,
    },
  };
}
