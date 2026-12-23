/** Maik's profile: the single source for the home, career, and about pages. */

export const LINKEDIN = 'https://www.linkedin.com/in/maik-hasler/';
export const GITHUB = 'https://github.com/maik-hasler';
export const AFUNTO = {
  repo: 'https://github.com/maik-hasler/afunto',
  docs: 'https://maik-hasler.github.io/afunto/Architecture.html',
};

/** The typed line under the name. */
export const ROLES = ['Software Architect', 'Trainer for apprentices', 'IHK Examiner', '.NET and cloud'];

/** Short facts shown under the hero buttons. */
export const CREDENTIALS = ['iSAQB CPSA-F', 'IHK examiner', 'Trainer at VRG'];

export interface CareerEvent {
  title: string;
  when: string;
  where: string;
  /** One or two short paragraphs, shown on the career page. */
  text: string[];
}

/** Newest first. */
export const CAREER: CareerEvent[] = [
  {
    title: 'Software Architect',
    when: 'since 2026',
    where: 'VRG GmbH · PROVIA',
    text: ['Architecture and technical strategy across VRG and PROVIA: cloud migration, managing technical debt, and introducing AI into business processes.'],
  },
  {
    title: 'iSAQB certified',
    when: 'CPSA-F · IMPROVE',
    where: 'Certification',
    text: ['Certified Professional for Software Architecture by the iSAQB, Foundation Level and Advanced Level module IMPROVE.'],
  },
  {
    title: 'Trainer & IHK examiner',
    when: 'since 2025',
    where: 'VRG GmbH · IHK Oldenburg',
    text: ['I train VRG’s software development apprentices and supervise interns.', 'As a member of the IHK Oldenburg examination board, I assess final exams for software developers.'],
  },
  {
    title: 'Software Developer',
    when: '2024 – 2025',
    where: 'VRG GmbH',
    text: ['Technical project planning and delivery of cloud services with .NET, containers, PostgreSQL, and CI/CD.'],
  },
  {
    title: 'A short detour',
    when: '2024',
    where: 'DM EDV- und Bürosysteme',
    text: ['Full-stack development with .NET Core and TypeScript, January to April 2024.'],
  },
  {
    title: 'Apprentice',
    when: '2021 – 2024',
    where: 'VRG GmbH',
    text: ['Apprenticeship as a software developer specializing in application development (Fachinformatiker Anwendungsentwicklung).'],
  },
];

export interface Skill {
  title: string;
  text: string;
}

/** The first skill is the one the others feed into. */
export const SKILLS: [Skill, ...Skill[]] = [
  { title: 'Architecture', text: 'Technical strategy, cloud migration, and managing technical debt.' },
  { title: '.NET', text: 'My primary stack since the start of my career.' },
  { title: 'TypeScript', text: 'Web frontends and tooling.' },
  { title: 'Cloud', text: 'Cloud services, containers, and CI/CD pipelines.' },
  { title: 'PostgreSQL', text: 'Relational data modeling and operations.' },
  { title: 'Mentoring', text: 'Training apprentices and examining at the IHK.' },
  { title: 'Documentation', text: 'Architecture documentation with arc42 and diagrams as code.' },
];

export const INTRO = 'I’m a software architect at VRG in Oldenburg, Germany. I work on technical strategy, cloud migration, and the long-term health of our systems, and I train the next generation of software developers.';

export interface OffDuty {
  title: string;
  kicker: string;
  text: string;
  link?: { url: string; label: string };
}

export const OFF_DUTY: OffDuty[] = [
  { title: 'Games', kicker: 'Interests', text: 'Magic: The Gathering, board games, and Path of Exile 2.' },
  { title: 'Afunto', kicker: 'Open source', text: 'A platform that matches volunteers with local needs. Its architecture is shown on the home page.', link: { url: AFUNTO.repo, label: 'View on GitHub' } },
  { title: 'Get in touch', kicker: 'Contact', text: 'For questions about software architecture or training apprentices, reach me on LinkedIn.', link: { url: LINKEDIN, label: 'LinkedIn profile' } },
];
