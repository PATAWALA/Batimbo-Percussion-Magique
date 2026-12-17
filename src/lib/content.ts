export type Lang = "fr" | "en";

export const contact = {
  email: "bigdesire87@gmail.com",
  // wa.me needs an international number (digits only, e.g. "16135550123"). Empty = button hidden.
  whatsapp: "",
  whatsappHandle: "@CUburundi",
  youtube: "https://www.youtube.com/@desirebigirimana3580",
  city: "Ottawa, Canada",
};

export type Photo = {
  src: string;
  w: number;
  h: number;
  alt: Record<Lang, string>;
  credit?: string;
  /** Crops a frame baked into the source file (e.g. a white Instagram border). */
  zoom?: number;
};

const p = (
  name: string,
  w: number,
  h: number,
  fr: string,
  en: string,
  credit?: string,
): Photo => ({ src: `/images/${name}.jpg`, w, h, alt: { fr, en }, credit });

export const photos = {
  hero: p("hero-procession", 1280, 901, "Les tambourinaires de Batimbo en procession, tambours sur la tête", "Batimbo drummers in procession, drums carried on their heads"),
  stageLeap: p("stage-leap", 720, 720, "Saut d'un danseur au-dessus des tambours, sur scène", "A dancer leaps above the drums on stage"),
  festivalLeap: p("festival-leap", 341, 341, "Saut acrobatique devant le public d'un festival", "An acrobatic leap in front of a festival crowd"),
  shield: { ...p("dancer-shield", 768, 960, "Danseur au bouclier aux couleurs du Burundi", "Dancer with a shield in the colours of Burundi", "Wizart Image"), zoom: 1.08 },
  spear: p("dancer-spear", 767, 960, "Danseur à la lance, en plein élan", "Dancer with a spear, mid-stride", "Wizart Image"),
  sepia: p("sepia-drummers", 720, 880, "Tambourinaires en pleine frappe", "Drummers mid-strike"),
  overhead: p("drum-overhead", 480, 480, "Tambour porté au-dessus de la tête", "A drum carried overhead"),
  soloist: p("soloist", 720, 1080, "Soliste frappant le tambour Batimbo", "A soloist striking the Batimbo drum"),
  drum: p("drum-batimbo", 756, 759, "Le tambour du groupe, peint aux couleurs du Burundi", "The group's drum, painted in the colours of Burundi"),
  drum2: p("drum-batimbo-2", 800, 600, "Tambour Batimbo Percussion Magique", "Batimbo Percussion Magique drum"),
  drumShield: p("drum-shield", 576, 576, "Tambour et bouclier du groupe", "The group's drum and shield"),
  youngDancer: p("young-dancer", 666, 669, "Jeune danseuse en tenue traditionnelle", "Young dancer in traditional dress"),
  youngDrummer: p("young-drummer", 720, 900, "Jeune danseur en plein mouvement", "Young dancer in full motion", "Burundi Bwiza Photography"),
  women: p("dancers-women", 1000, 665, "Danseuses et tambourinaire en tenue traditionnelle", "Dancers and a drummer in traditional dress"),
  duo: p("duo-basket", 534, 356, "Tambourinaire et danseuse à la corbeille", "A drummer and a dancer with a woven basket"),
  expo: p("expo-drummer", 768, 1024, "Tambourinaire sur une grande scène internationale", "A drummer on a large international stage"),
  elders: p("elders", 480, 480, "Les anciens et la nouvelle génération", "Elders and the new generation"),
  press: p("press", 1280, 720, "Le groupe interviewé par la presse", "The group interviewed by the press"),
  ensemble: p("ensemble", 960, 640, "L'ensemble en démonstration", "The full ensemble in performance"),
  afrofestival: p("afrofestival-2026", 2160, 2700, "Affiche AfroFestival Ottawa 2026 : Batimbo Percussion Magique en vedette", "AfroFestival Ottawa 2026 poster featuring Batimbo Percussion Magique"),
} satisfies Record<string, Photo>;

export const gallery: Photo[] = [
  photos.ensemble,
  photos.shield,
  photos.stageLeap,
  photos.soloist,
  photos.women,
  photos.sepia,
  photos.spear,
  photos.youngDrummer,
  photos.overhead,
  photos.duo,
  photos.expo,
  photos.youngDancer,
  photos.elders,
  photos.drum,
];

export type Video = { id: string; title: Record<Lang, string>; place: Record<Lang, string>; year: string };

export const videos: Video[] = [
  { id: "TPbUrBscch8", title: { fr: "AfroFestival Ottawa", en: "AfroFestival Ottawa" }, place: { fr: "Parc Mooney's Bay, Ottawa", en: "Mooney's Bay Park, Ottawa" }, year: "2026" },
  { id: "3It27GK2uI4", title: { fr: "Le Québec sous le charme", en: "Quebec, spellbound" }, place: { fr: "Québec, Canada", en: "Quebec, Canada" }, year: "2026" },
  { id: "SzSO02eMFZU", title: { fr: "En tournée", en: "On tour" }, place: { fr: "Allemagne", en: "Germany" }, year: "2024" },
  { id: "sdP6-JhIuoU", title: { fr: "Spectacle intégral", en: "Full live show" }, place: { fr: "Burundi", en: "Burundi" }, year: "2024" },
];

export const heroVideoId = "2-DazF1lNCU";

export const dict = {
  fr: {
    nav: { ingoma: "Ingoma", gallery: "Galerie", videos: "Vidéos", stages: "Scènes", services: "Prestations", book: "Réserver" },
    hero: {
      kicker: "Tambours royaux du Burundi",
      sub: "Percussion Magique",
      base: "Ottawa · Canada",
      cta: "Réserver le groupe",
      watch: "Voir le spectacle",
      scroll: "Défiler",
    },
    ingoma: {
      label: "Ingoma",
      lead: "Au Burundi, le tambour était sacré.",
      lead2: "Il annonçait les rois, les semailles et les victoires.",
      body: "Les Abatimbo étaient les gardiens des tambours royaux. Le groupe porte leur nom et leur frappe depuis plus de vingt ans, de Bujumbura à Ottawa.",
      stats: [
        { n: "25", l: "ans de scène" },
        { n: "3", l: "pays" },
        { n: "2014", l: "patrimoine UNESCO" },
      ],
      unesco: "Danse rituelle du tambour royal, inscrite au patrimoine culturel immatériel de l'humanité.",
    },
    gallery: { label: "En mouvement", title: "La force, la\u00a0joie, la\u00a0frappe." },
    videos: { label: "En scène", title: "Il faut l'entendre.", all: "Toute la chaîne YouTube", play: "Lire la vidéo" },
    stages: {
      label: "Scènes",
      title: "Là où les tambours ont résonné.",
      items: [
        { y: "2026", t: "AfroFestival Ottawa", d: "En vedette · Parc Mooney's Bay, Ottawa" },
        { y: "2026", t: "Festival Africa History", d: "Ottawa" },
        { y: "2026", t: "Tournée au Québec", d: "Québec, Canada" },
        { y: "2024", t: "Tournée en Allemagne", d: "Allemagne" },
        { y: "2024", t: "Spectacles et animations culturelles", d: "Bujumbura, Burundi" },
        { y: "2021", t: "20 ans du groupe", d: "Burundi" },
      ],
      poster: "Affiche officielle",
    },
    services: {
      label: "Prestations",
      title: "Pour les moments qui comptent.",
      items: [
        { t: "Festivals et scènes", d: "Un spectacle complet, taillé pour les grandes foules." },
        { t: "Mariages et dot", d: "L'entrée des mariés, comme au Burundi." },
        { t: "Galas et entreprises", d: "Une ouverture qui fait se lever la salle." },
        { t: "Écoles et ateliers", d: "Histoire, rythme et initiation au tambour." },
        { t: "Cérémonies et défilés", d: "Fêtes nationales, parades, accueils officiels." },
      ],
      travel: "Basés à Ottawa. Disponibles partout au Canada et à l'international.",
    },
    book: {
      label: "Réservation",
      title: "Votre événement. Nos tambours.",
      sub: "Dites-nous la date et le lieu. Nous répondons rapidement.",
      name: "Nom",
      email: "Courriel",
      type: "Type d'événement",
      types: ["Festival", "Mariage / dot", "Gala / entreprise", "École / atelier", "Cérémonie / défilé", "Autre"],
      date: "Date",
      city: "Ville",
      message: "Message",
      send: "Envoyer la demande",
      direct: "Ou directement",
      subject: "Demande de réservation",
      whatsapp: "WhatsApp",
    },
    footer: {
      tagline: "Tambours royaux du Burundi, basés à Ottawa.",
      credits: "Photos",
      rights: "Tous droits réservés.",
    },
    lightbox: { close: "Fermer", prev: "Précédente", next: "Suivante" },
  },
  en: {
    nav: { ingoma: "Ingoma", gallery: "Gallery", videos: "Videos", stages: "Stages", services: "Services", book: "Book" },
    hero: {
      kicker: "Royal drums of Burundi",
      sub: "Percussion Magique",
      base: "Ottawa · Canada",
      cta: "Book the group",
      watch: "Watch the show",
      scroll: "Scroll",
    },
    ingoma: {
      label: "Ingoma",
      lead: "In Burundi, the drum was sacred.",
      lead2: "It announced kings, the sowing season and victories.",
      body: "The Abatimbo were the keepers of the royal drums. The group carries their name and their beat, for more than twenty years, from Bujumbura to Ottawa.",
      stats: [
        { n: "25", l: "years on stage" },
        { n: "3", l: "countries" },
        { n: "2014", l: "UNESCO heritage" },
      ],
      unesco: "Ritual dance of the royal drum, inscribed on the Intangible Cultural Heritage of Humanity.",
    },
    gallery: { label: "In motion", title: "Power, joy, the\u00a0strike." },
    videos: { label: "On stage", title: "You have to hear it.", all: "The full YouTube channel", play: "Play video" },
    stages: {
      label: "Stages",
      title: "Where the drums have sounded.",
      items: [
        { y: "2026", t: "AfroFestival Ottawa", d: "Featured act · Mooney's Bay Park, Ottawa" },
        { y: "2026", t: "Festival Africa History", d: "Ottawa" },
        { y: "2026", t: "Quebec tour", d: "Quebec, Canada" },
        { y: "2024", t: "Germany tour", d: "Germany" },
        { y: "2024", t: "Shows and cultural events", d: "Bujumbura, Burundi" },
        { y: "2021", t: "The group turns 20", d: "Burundi" },
      ],
      poster: "Official poster",
    },
    services: {
      label: "Services",
      title: "For the moments that matter.",
      items: [
        { t: "Festivals and stages", d: "A full show, built for big crowds." },
        { t: "Weddings and dowry ceremonies", d: "The couple's entrance, the Burundian way." },
        { t: "Galas and corporate events", d: "An opening that brings the room to its feet." },
        { t: "Schools and workshops", d: "History, rhythm and a first go at the drum." },
        { t: "Ceremonies and parades", d: "National days, parades, official welcomes." },
      ],
      travel: "Based in Ottawa. Available across Canada and abroad.",
    },
    book: {
      label: "Booking",
      title: "Your event. Our drums.",
      sub: "Tell us the date and the place. We reply quickly.",
      name: "Name",
      email: "Email",
      type: "Type of event",
      types: ["Festival", "Wedding / dowry", "Gala / corporate", "School / workshop", "Ceremony / parade", "Other"],
      date: "Date",
      city: "City",
      message: "Message",
      send: "Send the request",
      direct: "Or directly",
      subject: "Booking request",
      whatsapp: "WhatsApp",
    },
    footer: {
      tagline: "Royal drums of Burundi, based in Ottawa.",
      credits: "Photos",
      rights: "All rights reserved.",
    },
    lightbox: { close: "Close", prev: "Previous", next: "Next" },
  },
};

export type Dict = (typeof dict)["fr"];
