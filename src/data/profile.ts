/**
 * Maik's profile: the single source for the home page.
 * Links are shared; everything a visitor reads exists once per language.
 */
import type { Lang } from '../i18n';

export const LINKEDIN = 'https://www.linkedin.com/in/maik-hasler/';
export const GITHUB = 'https://github.com/maik-hasler';
export const AFUNTO_LINKS = {
  repo: 'https://github.com/maik-hasler/afunto',
  docs: 'https://maik-hasler.github.io/afunto/Architecture.html',
};

/** Where people reach Maik; shared by both languages. */
export const CONTACT_LINKS = [
  { url: LINKEDIN, label: 'LinkedIn' },
  { url: GITHUB, label: 'GitHub' },
];

/** A side project next to Afunto: why it exists and where to find it. Without `url` it is private. */
export interface Project {
  title: string;
  text: string;
  url?: string;
  /** Link text; defaults to "GitHub". */
  linkLabel?: string;
  /** Screenshot set shown beside the project (see `ProjectScreens.astro`). */
  screens?: 'khaart';
}

export interface Profile {
  /** "About me", one paragraph each: who I am, then what fills my days and evenings. */
  intro: string[];
  afunto: {
    /** Why Afunto exists. Product work is paused; the repository stays a sandbox. */
    story: string[];
  };
  projects: Project[];
}

const en: Profile = {
  intro: [
    'I’m a software architect at VRG in Oldenburg, Germany. I work on technical strategy and cloud migration, and I make sure our systems stay maintainable.',
    'I also train our software development apprentices and examine others for the IHK, the chamber of commerce and industry. My main tools are .NET and TypeScript with PostgreSQL, and I write documentation as code with arc42. After work it’s Magic: The Gathering and board games, or Path of Exile 2.',
  ],
  afunto: {
    story: [
      'I wanted to build something that should exist: a place where organizations post what they need and volunteers sign up for a single time slot. And I wanted to learn on a real system.',
      'I presented it in a tech talk at VRG, back when it was still called Einsatzbereit. The question was when you would trust an AI to ship code that no human has read. After that I ran my first live user test, and every person got a role to play. They tried things I would never have looked at, and preparing such a session is real work.',
      'Product development is on hold. I now use Afunto to try out new tools on a real codebase.',
    ],
  },
  projects: [
    { title: 'Khaart', text: 'A scan app for Magic cards: point the phone camera at a card, and Khaart recognizes it and remembers which box it is in. It can list cards on Cardmarket too. I wanted to scan my cards instead of typing them in.', screens: 'khaart' },
    { title: 'Blogfolio', text: 'This site. I wanted one place for my posts, and the code is open.', url: 'https://github.com/maik-hasler/blogfolio' },
    { title: 'SeleniumSharper', text: 'My library of Selenium helpers for C#. It grew out of bots that watched Counter-Strike skin markets, bought skins below their usual price within seconds, and resold them. The bots are gone, but I kept the library.', url: 'https://github.com/maik-hasler/SeleniumSharper' },
    { title: 'More on GitHub', text: 'Smaller tools, projects from my school days, and learning material for software development apprentices.', url: GITHUB, linkLabel: 'github.com/maik-hasler' },
  ],
};

const de: Profile = {
  intro: [
    'Ich bin Softwarearchitekt bei der VRG in Oldenburg. Ich kümmere mich um technische Strategie und Cloud-Migration und achte darauf, dass unsere Systeme wartbar bleiben.',
    'Außerdem bilde ich bei der VRG Fachinformatiker für Anwendungsentwicklung aus und nehme für die IHK Prüfungen ab. Meine wichtigsten Werkzeuge sind .NET und TypeScript mit PostgreSQL. Dokumentation schreibe ich als Code mit arc42. Nach Feierabend: Magic: The Gathering und Brettspiele oder Path of Exile 2.',
  ],
  afunto: {
    story: [
      'Ich wollte etwas bauen, das es geben sollte: Organisationen schreiben Einsätze aus, und wer helfen will, meldet sich für ein einzelnes Zeitfenster an. Und ich wollte an einem echten System lernen.',
      'Vorgestellt habe ich es in einem Tech-Talk bei der VRG, damals noch unter dem Namen Einsatzbereit. Die Frage war, wann man einer KI zutraut, Code auszuliefern, den kein Mensch gelesen hat. Danach habe ich zum ersten Mal einen Live-Test mit Nutzern geleitet, und jede Person bekam eine Rolle. Sie haben Dinge ausprobiert, auf die ich nie gekommen wäre, und so einen Test vorzubereiten macht richtig Arbeit.',
      'Die Produktentwicklung ruht. Heute probiere ich an Afunto neue Werkzeuge aus, an echtem Code.',
    ],
  },
  projects: [
    { title: 'Khaart', text: 'Eine Scan-App für Magic-Karten: Handykamera auf die Karte halten, Khaart erkennt sie und merkt sich, in welcher Box sie liegt. Karten auf Cardmarket einstellen kann sie auch. Ich wollte Karten scannen statt abtippen.', screens: 'khaart' },
    { title: 'Blogfolio', text: 'Diese Seite. Ich wollte einen Ort für meine Artikel, und der Code ist offen.', url: 'https://github.com/maik-hasler/blogfolio' },
    { title: 'SeleniumSharper', text: 'Meine Bibliothek mit Selenium-Helfern für C#. Sie stammt aus Bots, die Märkte für Counter-Strike-Skins beobachteten, günstige Skins in Sekunden kauften und weiterverkauften. Die Bots gibt es nicht mehr, die Bibliothek schon.', url: 'https://github.com/maik-hasler/SeleniumSharper' },
    { title: 'Mehr auf GitHub', text: 'Kleinere Werkzeuge, alte Schulprojekte und Lernmaterial für Fachinformatiker für Anwendungsentwicklung.', url: GITHUB, linkLabel: 'github.com/maik-hasler' },
  ],
};

const PROFILES: Record<Lang, Profile> = { en, de };

export const getProfile = (lang: Lang): Profile => PROFILES[lang];
