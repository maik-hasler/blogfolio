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
    /** One architecture decision Maik would make again, from Afunto's ADRs. Shown after the first story paragraph. */
    decision: { adr: number; url: string; text: string; price: string };
  };
  projects: Project[];
}

const en: Profile = {
  intro: [
    'I’m a software architect at VRG in Oldenburg, Germany. I work on technical strategy, cloud migration, and the long-term health of our systems, and I train the next generation of software developers.',
    'My focus is software architecture, .NET, TypeScript, the cloud, PostgreSQL, and documentation as code with arc42. I train software development apprentices at VRG and examine them at the IHK. Off duty, it’s Magic: The Gathering, board games, and Path of Exile 2.',
  ],
  afunto: {
    story: [
      'Afunto started as a side project: a platform that matches volunteers with local needs.',
      'I presented it in a tech talk at VRG and then ran my first live user test, with everyone playing a role. People with other backgrounds test things I would never look at, and preparing such a session is a craft of its own.',
      'Product development is on hold. Today Afunto is my sandbox for new tools and approaches on a real codebase.',
    ],
    decision: {
      adr: 5,
      url: 'https://github.com/maik-hasler/afunto/blob/main/docs/ADRs/5_map_and_geocoding_request_proxying.adoc',
      text: 'Map tiles and city search go through Afunto\'s own backend, so OpenStreetMap never sees a visitor\'s IP address. I would decide the same way again.',
      price: 'the map now depends on the backend.',
    },
  },
  projects: [
    { title: 'Khaart', text: 'A scan app for Magic cards: point the phone camera at a card and Khaart recognises it, then keeps track of my collection and which box each card is in. Listing cards on Cardmarket is built in too. I wanted to scan cards instead of typing them in.', screens: 'khaart' },
    { title: 'Blogfolio', text: 'This site. I wanted one place for my articles and a page that shows how I think about architecture, built and maintained in the open.', url: 'https://github.com/maik-hasler/blogfolio' },
    { title: 'SeleniumSharper', text: 'My library of Selenium helpers for C#. It grew out of bots that watched Counter-Strike skin markets, bought skins below their usual price within seconds, and resold them. The bots are gone; the helpers stayed.', url: 'https://github.com/maik-hasler/SeleniumSharper' },
    { title: 'More on GitHub', text: 'Smaller tools, old school projects, and learning material for software development apprentices.', url: GITHUB, linkLabel: 'github.com/maik-hasler' },
  ],
};

const de: Profile = {
  intro: [
    'Ich bin Softwarearchitekt bei der VRG in Oldenburg. Ich kümmere mich um technische Strategie, Cloud-Migration und darum, dass unsere Systeme langfristig gesund bleiben. Außerdem bilde ich angehende Softwareentwickler aus.',
    'Meine Schwerpunkte sind Softwarearchitektur, .NET, TypeScript, Cloud, PostgreSQL und Dokumentation als Code mit arc42. Bei der VRG bilde ich Fachinformatiker für Anwendungsentwicklung aus und prüfe sie bei der IHK. Nach Feierabend: Magic: The Gathering, Brettspiele und Path of Exile 2.',
  ],
  afunto: {
    story: [
      'Afunto begann als Nebenprojekt: eine Plattform, die Ehrenamtliche mit Bedarf vor Ort zusammenbringt.',
      'Vorgestellt habe ich es in einem TechTalk bei der VRG und danach mein erstes Live-User-Testing geleitet, in dem jede Person eine Rolle spielte. Menschen mit anderem Hintergrund testen Dinge, auf die ich nie geschaut hätte, und so eine Sitzung vorzubereiten ist ein Handwerk für sich.',
      'Die Produktentwicklung ruht. Heute ist Afunto meine Sandbox für neue Werkzeuge und Ansätze an einer echten Codebasis.',
    ],
    decision: {
      adr: 5,
      url: 'https://github.com/maik-hasler/afunto/blob/main/docs/ADRs/5_map_and_geocoding_request_proxying.adoc',
      text: 'Kartenkacheln und Ortssuche laufen über Afuntos eigenes Backend, so sieht OpenStreetMap nie die IP-Adresse der Besucher. Ich würde wieder so entscheiden.',
      price: 'Die Karte hängt jetzt am Backend.',
    },
  },
  projects: [
    { title: 'Khaart', text: 'Eine Scan-App für Magic-Karten: Handykamera auf die Karte halten, Khaart erkennt sie und verwaltet meine Sammlung samt der Kiste, in der jede Karte liegt. Karten auf Cardmarket einstellen kann sie auch. Ich wollte Karten scannen statt abtippen.', screens: 'khaart' },
    { title: 'Blogfolio', text: 'Diese Seite. Ich wollte einen Ort für meine Artikel und eine Seite, die zeigt, wie ich über Architektur denke, offen entwickelt.', url: 'https://github.com/maik-hasler/blogfolio' },
    { title: 'SeleniumSharper', text: 'Meine Bibliothek mit Selenium-Helfern für C#. Sie entstand aus Bots, die Märkte für Counter-Strike-Skins beobachtet, Skins unter ihrem üblichen Preis binnen Sekunden gekauft und weiterverkauft haben. Die Bots sind weg, die Helfer geblieben.', url: 'https://github.com/maik-hasler/SeleniumSharper' },
    { title: 'Mehr auf GitHub', text: 'Kleinere Werkzeuge, alte Schulprojekte und Lernmaterial für Fachinformatiker für Anwendungsentwicklung.', url: GITHUB, linkLabel: 'github.com/maik-hasler' },
  ],
};

const PROFILES: Record<Lang, Profile> = { en, de };

export const getProfile = (lang: Lang): Profile => PROFILES[lang];
