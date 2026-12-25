/** Maik's profile: the single source for the home, career, and about pages. */

export const LINKEDIN = 'https://www.linkedin.com/in/maik-hasler/';
export const GITHUB = 'https://github.com/maik-hasler';
export const AFUNTO = {
  repo: 'https://github.com/maik-hasler/afunto',
  docs: 'https://maik-hasler.github.io/afunto/Architecture.html',
  /** Why Afunto exists. Product work is paused; the repository stays a sandbox. */
  story: [
    'Afunto started as a side project: a platform that matches volunteers with local needs, one time slot at a time.',
    'Product development is on hold for now. The repository is still my sandbox, the place where I try out new tools and ideas on a real codebase instead of a toy example, and I keep working on it.',
  ],
  /** The three things the sandbox is for. Each backed by what is in the repo. */
  learnings: [
    {
      title: 'AI-assisted development',
      text: 'Coding agents with project rules, review agents for architecture, accessibility, migrations, and translations, hooks that guard generated code, and MCP servers in the dev loop.',
    },
    {
      title: 'Software architecture',
      text: 'Clean Architecture with CQRS-style handlers, a transactional outbox for domain events, and architecture tests that keep dependencies pointing inward.',
    },
    {
      title: 'Documentation as code',
      text: 'arc42 in AsciiDoc with PlantUML views, 16 architecture decision records, and technical debt records, published to GitHub Pages on every push.',
    },
  ],
};

/** The typed line under the name. */
export const ROLES = ['Software Architect', 'Trainer for apprentices', 'IHK Examiner', '.NET and cloud'];

/** Short facts shown under the hero buttons. */
export const CREDENTIALS = ['iSAQB CPSA-F', 'IHK examiner', 'Trainer at VRG'];

export interface CareerEvent {
  title: string;
  when: string;
  where: string;
}

/** Newest first. */
export const CAREER: CareerEvent[] = [
  {
    title: 'Software Architect',
    when: 'since 2026',
    where: 'VRG GmbH · PROVIA',
  },
  {
    title: 'iSAQB certified',
    when: 'CPSA-F · IMPROVE',
    where: 'Certification',
  },
  {
    title: 'Trainer & IHK examiner',
    when: 'since 2025',
    where: 'VRG GmbH · IHK Oldenburg',
  },
  {
    title: 'Software Developer',
    when: '2024 – 2025',
    where: 'VRG GmbH',
  },
  {
    title: 'A short detour',
    when: '2024',
    where: 'DM EDV- und Bürosysteme',
  },
  {
    title: 'Apprentice',
    when: '2021 – 2024',
    where: 'VRG GmbH',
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
  { title: 'Afunto', kicker: 'Open source', text: 'My sandbox for AI-assisted development, software architecture, and documentation. Its architecture is shown on the home page.', link: { url: AFUNTO.repo, label: 'View on GitHub' } },
  { title: 'Get in touch', kicker: 'Contact', text: 'For questions about software architecture or training apprentices, reach me on LinkedIn.', link: { url: LINKEDIN, label: 'LinkedIn profile' } },
];
