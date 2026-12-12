// The two languages of the site. English lives at /about, French at /fr/about.
export const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
];

// The address of a page in the given language: '/about' → '/fr/about', '/' → '/fr/'.
export function localize(path, lang) {
  const base = String(path || '/').replace(/^\/fr(?=\/|$)/, '') || '/';
  if (lang !== 'fr') return base;
  return base === '/' ? '/fr/' : '/fr' + base;
}

// Words used on every page (menu, footer, header).
export const ui = {
  en: {
    menu: 'Menu',
    languageSwitch: 'Language',
    description: 'MusicALL: musical care as a pathway to learning for all children in early childhood education and care. A project at the University of Luxembourg.',
    homeTitle: 'MusicALL | Musical care as a pathway to learning for all children',
    copyright: 'Copyright © Université du Luxembourg 2026. All rights reserved',
  },
  fr: {
    menu: 'Menu',
    languageSwitch: 'Langue',
    description: "MusicALL : le soin musical comme chemin d'apprentissage pour tous les enfants dans l'éducation et l'accueil de la petite enfance. Un projet de l'Université du Luxembourg.",
    homeTitle: "MusicALL | Le soin musical, un chemin d'apprentissage pour tous les enfants",
    copyright: 'Copyright © Université du Luxembourg 2026. Tous droits réservés',
  },
};
