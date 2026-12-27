/**
 * Maik's profile: the single source for the home and about pages.
 * Links are shared; everything a visitor reads exists once per language.
 */
import type { Lang } from '../i18n';

export const LINKEDIN = 'https://www.linkedin.com/in/maik-hasler/';
export const GITHUB = 'https://github.com/maik-hasler';
export const AFUNTO_LINKS = {
  repo: 'https://github.com/maik-hasler/afunto',
  docs: 'https://maik-hasler.github.io/afunto/Architecture.html',
};

export interface Skill {
  title: string;
  text: string;
}

export interface OffDuty {
  title: string;
  kicker: string;
  text: string;
  link?: { url: string; label: string };
}

/** A side project next to Afunto: why it exists and where to find it. Without `url` it is private. */
export interface Project {
  title: string;
  text: string;
  url?: string;
  /** Link text; defaults to "GitHub". */
  linkLabel?: string;
}

export interface Profile {
  intro: string;
  /** The typed line under the name. */
  roles: string[];
  /** The first skill is the one the others feed into. */
  skills: [Skill, ...Skill[]];
  offDuty: OffDuty[];
  afunto: {
    /** Why Afunto exists. Product work is paused; the repository stays a sandbox. */
    story: string[];
    /** The three things the sandbox is for. Each backed by what is in the repo. */
    learnings: { title: string; text: string }[];
  };
  projects: Project[];
}

const en: Profile = {
  intro: 'I’m a software architect at VRG in Oldenburg, Germany. I work on technical strategy, cloud migration, and the long-term health of our systems, and I train the next generation of software developers.',
  roles: ['Software Architect', 'Trainer for apprentices', 'IHK Examiner'],
  skills: [
    { title: 'Architecture', text: 'Technical strategy, cloud migration, and managing technical debt.' },
    { title: '.NET', text: 'My primary stack since the start of my career.' },
    { title: 'TypeScript', text: 'Web frontends and tooling.' },
    { title: 'Cloud', text: 'Cloud services, containers, and CI/CD pipelines.' },
    { title: 'PostgreSQL', text: 'Relational data modeling and operations.' },
    { title: 'Mentoring', text: 'Training apprentices and examining at the IHK.' },
    { title: 'Documentation', text: 'Architecture documentation with arc42 and diagrams as code.' },
  ],
  offDuty: [
    { title: 'Games', kicker: 'Interests', text: 'Magic: The Gathering, board games, and Path of Exile 2.' },
    { title: 'Afunto', kicker: 'Open source', text: 'My sandbox for AI-assisted development, software architecture, and documentation. Its architecture is shown on the home page.', link: { url: AFUNTO_LINKS.repo, label: 'View on GitHub' } },
    { title: 'Get in touch', kicker: 'Contact', text: 'For questions about software architecture or training apprentices, reach me on LinkedIn.', link: { url: LINKEDIN, label: 'LinkedIn profile' } },
  ],
  afunto: {
    story: [
      'Afunto started as a side project: a platform that matches volunteers with local needs, one time slot at a time.',
      'Product development is on hold for now. Today Afunto is my sandbox for trying out new ideas: new tools and approaches on a real codebase instead of a toy example. I keep working on it.',
    ],
    learnings: [
      { title: 'AI-assisted development', text: 'Coding agents with project rules, review agents for architecture, accessibility, migrations, and translations, hooks that guard generated code, and MCP servers in the dev loop.' },
      { title: 'Software architecture', text: 'Clean Architecture with CQRS-style handlers, a transactional outbox for domain events, and architecture tests that keep dependencies pointing inward.' },
      { title: 'Documentation as code', text: 'arc42 in AsciiDoc with PlantUML views, 16 architecture decision records, and technical debt records, published to GitHub Pages on every push.' },
    ],
  },
  projects: [
    { title: 'Khaart', text: 'I play Magic and sell cards on Cardmarket. Listing them one by one took forever, and with thousands of cards in boxes I never knew where one was. Khaart lists cards in a few clicks and remembers which box each one is in.' },
    { title: 'Blogfolio', text: 'This site. I wanted one place for my articles and a page that shows how I think about architecture, built and maintained in the open.', url: 'https://github.com/maik-hasler/blogfolio' },
    { title: 'More on GitHub', text: 'Smaller tools, old school projects, and learning material for software development apprentices.', url: GITHUB, linkLabel: 'github.com/maik-hasler' },
  ],
};

const de: Profile = {
  intro: 'Ich bin Softwarearchitekt bei der VRG in Oldenburg. Ich kümmere mich um technische Strategie, Cloud-Migration und darum, dass unsere Systeme langfristig gesund bleiben. Außerdem bilde ich angehende Softwareentwickler aus.',
  roles: ['Softwarearchitekt', 'Ausbilder', 'IHK-Prüfer'],
  skills: [
    { title: 'Architektur', text: 'Technische Strategie, Cloud-Migration und der Umgang mit technischen Schulden.' },
    { title: '.NET', text: 'Mein Haupt-Stack seit Beginn meiner Laufbahn.' },
    { title: 'TypeScript', text: 'Web-Frontends und Tooling.' },
    { title: 'Cloud', text: 'Cloud-Dienste, Container und CI/CD-Pipelines.' },
    { title: 'PostgreSQL', text: 'Relationale Datenmodellierung und Betrieb.' },
    { title: 'Ausbildung', text: 'Auszubildende begleiten und bei der IHK prüfen.' },
    { title: 'Dokumentation', text: 'Architekturdoku mit arc42 und Diagrammen als Code.' },
  ],
  offDuty: [
    { title: 'Spiele', kicker: 'Interessen', text: 'Magic: The Gathering, Brettspiele und Path of Exile 2.' },
    { title: 'Afunto', kicker: 'Open Source', text: 'Meine Sandbox für KI-gestützte Entwicklung, Softwarearchitektur und Dokumentation. Die Architektur steht auf der Startseite.', link: { url: AFUNTO_LINKS.repo, label: 'Auf GitHub ansehen' } },
    { title: 'Kontakt', kicker: 'Kontakt', text: 'Fragen zu Softwarearchitektur oder zur Ausbildung? Schreib mir auf LinkedIn.', link: { url: LINKEDIN, label: 'LinkedIn-Profil' } },
  ],
  afunto: {
    story: [
      'Afunto begann als Nebenprojekt: eine Plattform, die Ehrenamtliche mit Bedarf vor Ort zusammenbringt, Zeitfenster für Zeitfenster.',
      'Die Produktentwicklung ruht vorerst. Heute ist Afunto meine Sandbox für neue Ideen: neue Werkzeuge und Ansätze an einer echten Codebasis statt an einem Spielzeugbeispiel. Daran arbeite ich weiter.',
    ],
    learnings: [
      { title: 'KI-gestützte Entwicklung', text: 'Coding-Agents mit Projektregeln, Review-Agents für Architektur, Barrierefreiheit, Migrationen und Übersetzungen, Hooks, die generierten Code schützen, und MCP-Server im Entwicklungsalltag.' },
      { title: 'Softwarearchitektur', text: 'Clean Architecture mit CQRS-Handlern, eine Transactional Outbox für Domain Events und Architekturtests, die Abhängigkeiten nach innen zeigen lassen.' },
      { title: 'Dokumentation als Code', text: 'arc42 in AsciiDoc mit PlantUML-Sichten, 16 Architecture Decision Records und Technical Debt Records, bei jedem Push auf GitHub Pages veröffentlicht.' },
    ],
  },
  projects: [
    { title: 'Khaart', text: 'Ich spiele Magic und verkaufe Karten auf Cardmarket. Jede Karte einzeln einzustellen hat ewig gedauert, und bei Tausenden Karten in Kisten wusste ich nie, wo eine liegt. Khaart stellt Karten mit wenigen Klicks ein und merkt sich, in welcher Kiste jede liegt.' },
    { title: 'Blogfolio', text: 'Diese Seite. Ich wollte einen Ort für meine Artikel und eine Seite, die zeigt, wie ich über Architektur denke, offen entwickelt.', url: 'https://github.com/maik-hasler/blogfolio' },
    { title: 'Mehr auf GitHub', text: 'Kleinere Werkzeuge, alte Schulprojekte und Lernmaterial für Fachinformatiker für Anwendungsentwicklung.', url: GITHUB, linkLabel: 'github.com/maik-hasler' },
  ],
};

const PROFILES: Record<Lang, Profile> = { en, de };

export const getProfile = (lang: Lang): Profile => PROFILES[lang];
