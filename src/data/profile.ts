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
    /** Why Afunto exists: to learn. Going live was never the goal, only an option. */
    story: string[];
  };
  projects: Project[];
}

const en: Profile = {
  intro: [
    'I’m a software architect at VRG in Oldenburg, Germany. I work on technical strategy and make sure our systems stay maintainable. Right now I’m thinking about how to move large parts of our software to the cloud, and where AI-assisted interfaces make sense.',
    'I also train our software development apprentices and examine others for the IHK, the chamber of commerce and industry. With AI around, the technology matters less to me than the fundamentals. I write documentation as code with arc42. After work it’s Magic: The Gathering and board games, or Path of Exile 2.',
  ],
  afunto: {
    story: [
      'Above all, I wanted to learn something. I also liked the idea: organizations post what they need, and volunteers sign up for a single time slot. Going live was never the goal, but I always kept that option open.',
      'I presented it in a tech talk at VRG, back when it was still called Einsatzbereit. The question was when you would trust an AI to ship code that no human has read. After that I ran my first live user test, and every person got a role to play. They tried things I would never have looked at, and preparing such a session is real work.',
      'I’m not building Afunto any further at the moment, but I plan to use it to try things out.',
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
    'Ich bin Softwarearchitekt bei der VRG in Oldenburg. Ich kümmere mich um technische Strategie und achte darauf, dass unsere Systeme wartbar bleiben. Zurzeit überlege ich, wie wir große Teile unserer Software in die Cloud bringen und wo KI-gestützte Oberflächen sinnvoll sind.',
    'Außerdem bilde ich bei der VRG Fachinformatiker für Anwendungsentwicklung aus und nehme für die IHK Prüfungen ab. Im Zeitalter von KI sind mir die Grundlagen wichtiger als die Technologie. Dokumentation schreibe ich als Code mit arc42. Nach Feierabend: Magic: The Gathering und Brettspiele oder Path of Exile 2.',
  ],
  afunto: {
    story: [
      'Ich wollte vor allem etwas lernen. Die Idee fand ich außerdem charmant: Organisationen schreiben Einsätze aus, und wer helfen will, meldet sich für ein einzelnes Zeitfenster an. Live zu gehen war nie das Ziel, aber die Option habe ich mir immer offengehalten.',
      'Vorgestellt habe ich es in einem Tech-Talk bei der VRG, damals noch unter dem Namen Einsatzbereit. Die Frage war, wann man einer KI zutraut, Code auszuliefern, den kein Mensch gelesen hat. Danach habe ich zum ersten Mal einen Live-Test mit Nutzern geleitet, und jede Person bekam eine Rolle. Sie haben Dinge ausprobiert, auf die ich nie gekommen wäre, und so einen Test vorzubereiten macht richtig Arbeit.',
      'Derzeit entwickle ich Afunto nicht weiter, möchte daran aber noch Dinge ausprobieren.',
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
