// The menu, in each language. The French pages live under /fr (see i18n.js).
export const nav = {
  en: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Take part!', href: '/contribute' },
    { label: 'Team', href: '/team' },
    // Hidden from the menu for now; the page still exists at /thanks.
    // { label: 'Thanks!', href: '/thanks' },
    { label: 'Contact', href: '/contact' },
  ],
  fr: [
    { label: 'Accueil', href: '/fr/' },
    { label: 'Le projet', href: '/fr/about' },
    { label: 'Participez !', href: '/fr/contribute' },
    { label: 'Équipe', href: '/fr/team' },
    // Hidden from the menu for now; the page still exists at /fr/thanks.
    // { label: 'Merci !', href: '/fr/thanks' },
    { label: 'Contact', href: '/fr/contact' },
  ],
};
