export type LibraryResource = {
  id: string;
  name: string;
  category: "Création 3D" | "Image" | "Montage vidéo";
  summary: string;
  license: string;
  format: string;
  officialUrl: string;
  sourceLabel: string;
  verifiedOn: string;
};

export const libraryResources: LibraryResource[] = [
  {
    id: "blender",
    name: "Blender",
    category: "Création 3D",
    summary: "Suite libre de création 3D : modélisation, animation, rendu et effets visuels.",
    license: "GNU GPL v2 ou ultérieure",
    format: "Application de bureau",
    officialUrl: "https://www.blender.org/about/license/",
    sourceLabel: "Site officiel · Licence",
    verifiedOn: "7 décembre 2026",
  },
  {
    id: "gimp",
    name: "GIMP",
    category: "Image",
    summary: "Éditeur d’images libre pour la retouche photo, la composition et la création graphique.",
    license: "GNU GPL v3 ou ultérieure",
    format: "Application de bureau",
    officialUrl: "https://www.gimp.org/docs/userfaq.html",
    sourceLabel: "Site officiel · FAQ licence",
    verifiedOn: "7 décembre 2026",
  },
  {
    id: "kdenlive",
    name: "Kdenlive",
    category: "Montage vidéo",
    summary: "Logiciel libre de montage vidéo multipiste, avec outils de titrage et d’effets.",
    license: "GPL-3.0",
    format: "Application de bureau",
    officialUrl: "https://kdenlive.org/about/",
    sourceLabel: "Site officiel · À propos",
    verifiedOn: "7 décembre 2026",
  },
];

export const libraryCategories = [
  "Toutes",
  "Création 3D",
  "Image",
  "Montage vidéo",
] as const;
