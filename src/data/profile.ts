/** Maik's profile: the single source for the home, career, and about pages. */

export const LINKEDIN = 'https://www.linkedin.com/in/maik-hasler/';
export const GITHUB = 'https://github.com/maik-hasler';
export const AFUNTO = {
  repo: 'https://github.com/maik-hasler/afunto',
  docs: 'https://maik-hasler.github.io/afunto/Architecture.html',
};

/** The typed line under the greeting. */
export const ROLES = ['I design systems.', 'I train apprentices.', 'I write about software.', 'I say “it depends”.'];

export interface CareerEvent {
  title: string;
  when: string;
  where: string;
  /** First paragraph is the fact, a second one may carry the joke. */
  text: string[];
}

/** Newest first. An append-only log: add to the top, never rewrite. */
export const CAREER: CareerEvent[] = [
  {
    title: 'Software Architect',
    when: 'since 2026',
    where: 'VRG GmbH · PROVIA',
    text: ['Architecture and technical strategy: cloud migration, technical debt, and bringing AI into the business.'],
  },
  {
    title: 'iSAQB certified',
    when: 'CPSA-F · CPSA-A',
    where: 'Certification',
    text: ['CPSA-F and CPSA-A IMPROVE, passed.', 'I may now answer every question with “it depends”, officially.'],
  },
  {
    title: 'Trainer & IHK examiner',
    when: 'since 2025',
    where: 'VRG GmbH · IHK Oldenburg',
    text: ['I train our software development apprentices and supervise interns. I also examine apprentices at the IHK.', 'Now I ask the questions I used to sweat over.'],
  },
  {
    title: 'Software Developer',
    when: '2024 – 2025',
    where: 'VRG GmbH',
    text: ['Technical project planning and delivery, cloud services, and a lot of .NET, containers, PostgreSQL, and CI/CD.', 'Deployed on a Friday once. Nothing broke. I don’t talk about it.'],
  },
  {
    title: 'A short detour',
    when: '2024',
    where: 'DM EDV- und Bürosysteme',
    text: ['Full-stack work with .NET Core, TypeScript, and HeidiSQL from January to April 2024.', 'Three months later I was back at VRG. Some save files are worth keeping.'],
  },
  {
    title: 'Apprentice',
    when: '2021 – 2024',
    where: 'VRG GmbH',
    text: ['My apprenticeship as a software developer, focused on application development.', 'Before that I was the kid who wrote tools for games instead of just playing them. Same energy, better tests.'],
  },
];

export interface Skill {
  title: string;
  text: string;
}

/** The first skill is the one the others feed into. */
export const SKILLS: [Skill, ...Skill[]] = [
  { title: 'Architecture', text: 'Technical strategy, cloud migration, and paying down technical debt without stopping the business.' },
  { title: '.NET', text: 'My main stack since day one. Also the topic of most of my blog posts.' },
  { title: 'TypeScript', text: 'For everything that runs in a browser, including this page.' },
  { title: 'Cloud', text: 'Cloud services, containers, and CI/CD pipelines, from planning to delivery.' },
  { title: 'PostgreSQL', text: 'My default database until a requirement proves otherwise.' },
  { title: 'Mentoring', text: 'Training apprentices and examining at the IHK. Explaining things is half of architecture.' },
  { title: 'Writing', text: 'Blog posts, architecture docs, and diagrams as code. Mentoring that scales.' },
];

export const INTRO = 'Software architect, trainer, and IHK examiner. I like systems that are boring in production and interesting on the whiteboard.';

export interface OffDuty {
  title: string;
  kicker: string;
  text: string;
  link?: { url: string; label: string };
}

export const OFF_DUTY: OffDuty[] = [
  { title: 'Games', kicker: 'offline', text: 'Magic: The Gathering, board games, and Path of Exile 2. Still writes tools for games instead of just playing them.' },
  { title: 'Afunto', kicker: 'side project', text: 'Volunteer coordination for local causes. Open source, and the system in the diagram on the home page.', link: { url: AFUNTO.repo, label: 'View on GitHub' } },
  { title: 'Say hi', kicker: 'LinkedIn', text: 'Want to talk about architecture, training apprentices, or a game night? Message me.', link: { url: LINKEDIN, label: 'Message me on LinkedIn' } },
];
