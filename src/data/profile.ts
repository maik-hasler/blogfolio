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
  /** The line above the contact buttons. */
  contact: string;
  afunto: {
    /** Why Afunto exists. Product work is paused; the repository stays a sandbox. */
    story: string[];
  };
  projects: Project[];
}

const en: Profile = {
  intro: [
    'I’m a software architect at VRG in Oldenburg, Germany. I work on technical strategy, cloud migration, and the long-term health of our systems, and I train the next generation of software developers.',
    'My focus is software architecture, .NET, TypeScript, the cloud, PostgreSQL, and documentation as code with arc42. I train software development apprentices at VRG and examine them at the IHK. Off duty, it’s Magic: The Gathering, board games, and Path of Exile 2.',
  ],
  contact: 'Questions about architecture or training apprentices? Write to me.',
  afunto: {
    story: [
      'Afunto started as a side project: a platform that matches volunteers with local needs, one time slot at a time.',
      'One decision I would make again: map tiles and city search go through Afunto\'s own backend instead of straight from the browser to OpenStreetMap, so OpenStreetMap only sees the server\'s IP address, never the visitor\'s. The price: the map now depends on the backend, and the tile cache needs rework if the backend ever runs on more than one instance.',
      'I presented it in a tech talk to colleagues at VRG, with insights into how Einsatzbereit, as Afunto was called back then, was built. Afterwards I ran a live user test: everyone played one role, and I collected the difficulties, feedback, and suggestions for improvement.',
      'It was the first such session I had ever run, a job that usually belongs to a product owner or a tester, not to a developer or architect. Two things stuck: people with a different background test aspects I would never have looked at, and preparing a session like this is a craft of its own. I know now what I would do differently next time.',
      'Product development is on hold for now. Today Afunto is my sandbox for trying out new ideas: new tools and approaches on a real codebase instead of a toy example. I keep working on it.',
    ],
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
  contact: 'Fragen zu Architektur oder Ausbildung? Schreib mir.',
  afunto: {
    story: [
      'Afunto begann als Nebenprojekt: eine Plattform, die Ehrenamtliche mit Bedarf vor Ort zusammenbringt, Zeitfenster für Zeitfenster.',
      'Eine Entscheidung, die ich wieder so treffen würde: Kartenkacheln und Ortssuche laufen über Afuntos eigenes Backend statt direkt vom Browser zu OpenStreetMap. So sieht OpenStreetMap nur die IP-Adresse des Servers, nie die der Besucher. Der Preis: Die Karte hängt jetzt am Backend, und der Kachel-Cache muss überarbeitet werden, sobald das Backend auf mehr als einer Instanz läuft.',
      'Vor Kolleg:innen bei der VRG habe ich es in einem TechTalk vorgestellt und Einblicke in die Entwicklung von Einsatzbereit gegeben, wie Afunto damals hieß. Danach gab es ein Live-User-Testing: Jede Person hat eine Rolle gespielt, und ich habe Schwierigkeiten, Feedback und Verbesserungsvorschläge aufgenommen.',
      'Es war die erste Veranstaltung dieser Art, die ich geleitet habe, eine Aufgabe, die sonst bei Product Owner oder Testern liegt, nicht bei Entwicklern oder Architekten. Zwei Dinge sind geblieben: Menschen mit anderem Hintergrund testen Aspekte, auf die ich nie geschaut hätte, und so eine Sitzung vorzubereiten ist ein Handwerk für sich. Ich weiß jetzt, was ich beim nächsten Mal anders machen würde.',
      'Die Produktentwicklung ruht vorerst. Heute ist Afunto meine Sandbox für neue Ideen: neue Werkzeuge und Ansätze an einer echten Codebasis statt an einem Spielzeugbeispiel. Daran arbeite ich weiter.',
    ],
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
