import type { Lang } from './index';

/** Every UI string, per language. The English set defines the keys. */
const en = {
  'meta.home.title': 'Maik Hasler | Software Architect and Trainer from Oldenburg',
  'meta.home.description': 'Maik Hasler is a software architect, trainer, and IHK examiner in Oldenburg, Germany. Writing about .NET, architecture, and the decisions in between.',
  'meta.about.title': 'About | Maik Hasler',
  'meta.about.description': 'Maik Hasler: software architect, trainer, and IHK examiner in Oldenburg. Expertise and interests.',
  'meta.blog.title': 'Blog | Maik Hasler',
  'meta.blog.description': 'Posts by Maik Hasler about .NET, software architecture, domain-driven design, and documentation.',

  'nav.main': 'Main navigation',
  'nav.home': 'Home',
  'nav.blog': 'Blog',
  'nav.about': 'About',
  'nav.homeLink': ', home',
  'nav.skip': 'Skip to content',
  'lang.switch': 'Deutsch',
  'lang.switchShort': 'DE',

  'search.open': 'Search posts',
  'search.label': 'Search',
  'search.placeholder': 'Search posts by title, topic, or tag',
  'search.query': 'Search query',
  'search.close': 'Close',
  'search.results': 'Results',
  'search.count': '{n} results, press Enter to open the first',
  'search.none': 'No results',
  'search.noneLong': 'No posts match that search.',

  'theme.toDark': 'Switch to dark theme',
  'theme.toLight': 'Switch to light theme',

  'footer.nav': 'Footer navigation',
  'footer.rss': 'RSS Feed',
  'footer.sitemap': 'Sitemap',
  'footer.source': 'Source Code',
  'footer.place': 'Oldenburg, Germany',
  'common.newTab': ' (opens in a new tab)',

  'hero.greeting': 'Hi, I’m',
  'hero.lede': 'Software architect at VRG GmbH, trainer and examiner for software development apprentices.',
  'hero.blog': 'Read the blog',
  'hero.about': 'About me',

  'c4.aria': 'Interactive architecture diagram of Afunto',
  'c4.heading': 'Explore {name}.',
  'c4.sub': 'One of my side projects: an open-source platform for spontaneous volunteering that meets local needs.',
  'c4.docs': 'Architecture docs',
  'c4.levels': 'Diagram level',

  'home.afunto.title': 'Why Afunto exists',
  'home.projects.label': 'Projects',
  'home.projects.title': 'Other projects',
  'home.projects.more': 'More on GitHub',
  'home.projects.private': 'Private repository',
  'home.posts.label': 'Writing',
  'home.posts.title': 'Latest posts',
  'home.posts.more': 'All posts',
  'home.about.label': '[About]',
  'home.about.title': 'About me',
  'home.about.more': 'More about me',
  'portrait.alt': 'Portrait of Maik',

  'about.label': 'Profile',
  'about.title': 'About',
  'about.skills.label': 'Skills',
  'about.skills.title': 'Expertise',
  'about.skills.lede': 'The areas I work in, and how they come together in architecture.',
  'about.personal.label': 'Personal',
  'about.personal.title': 'Beyond work',

  'blog.label': 'Writing',
  'blog.title': 'Blog',
  'blog.lede': '{n} articles on .NET, software architecture, domain-driven design, and documentation.',
  'blog.englishOnly': '',
  'post.read': 'Read',
};

export type UiKey = keyof typeof en;

const de: Record<UiKey, string> = {
  'meta.home.title': 'Maik Hasler | Softwarearchitekt und Ausbilder aus Oldenburg',
  'meta.home.description': 'Maik Hasler ist Softwarearchitekt, Ausbilder und IHK-Prüfer in Oldenburg. Er schreibt über .NET, Softwarearchitektur und technische Entscheidungen.',
  'meta.about.title': 'Über mich | Maik Hasler',
  'meta.about.description': 'Maik Hasler: Softwarearchitekt, Ausbilder und IHK-Prüfer in Oldenburg. Schwerpunkte und Interessen.',
  'meta.blog.title': 'Blog | Maik Hasler',
  'meta.blog.description': 'Artikel von Maik Hasler über .NET, Softwarearchitektur, Domain-Driven Design und Dokumentation.',

  'nav.main': 'Hauptnavigation',
  'nav.home': 'Start',
  'nav.blog': 'Blog',
  'nav.about': 'Über mich',
  'nav.homeLink': ', Startseite',
  'nav.skip': 'Zum Inhalt springen',
  'lang.switch': 'English',
  'lang.switchShort': 'EN',

  'search.open': 'Artikel durchsuchen',
  'search.label': 'Suche',
  'search.placeholder': 'Nach Titel, Thema oder Tag suchen',
  'search.query': 'Suchbegriff',
  'search.close': 'Schließen',
  'search.results': 'Ergebnisse',
  'search.count': '{n} Treffer, Enter öffnet den ersten',
  'search.none': 'Keine Treffer',
  'search.noneLong': 'Kein Artikel passt zu dieser Suche.',

  'theme.toDark': 'Zum dunklen Design wechseln',
  'theme.toLight': 'Zum hellen Design wechseln',

  'footer.nav': 'Fußzeilennavigation',
  'footer.rss': 'RSS-Feed',
  'footer.sitemap': 'Sitemap',
  'footer.source': 'Quellcode',
  'footer.place': 'Oldenburg',
  'common.newTab': ' (öffnet in neuem Tab)',

  'hero.greeting': 'Hi, ich bin',
  'hero.lede': 'Softwarearchitekt bei der VRG GmbH, Ausbilder und IHK-Prüfer für Fachinformatiker für Anwendungsentwicklung.',
  'hero.blog': 'Zum Blog',
  'hero.about': 'Über mich',

  'c4.aria': 'Interaktives Architekturdiagramm von Afunto',
  'c4.heading': 'Entdecke {name}.',
  'c4.sub': 'Eines meiner Nebenprojekte: eine Open-Source-Plattform für spontanes Ehrenamt, das Bedarf vor Ort deckt.',
  'c4.docs': 'Architekturdoku',
  'c4.levels': 'Diagrammebene',

  'home.afunto.title': 'Warum es Afunto gibt',
  'home.projects.label': 'Projekte',
  'home.projects.title': 'Weitere Projekte',
  'home.projects.more': 'Mehr auf GitHub',
  'home.projects.private': 'Privates Repository',
  'home.posts.label': 'Artikel',
  'home.posts.title': 'Neueste Artikel',
  'home.posts.more': 'Alle Artikel',
  'home.about.label': '[Über mich]',
  'home.about.title': 'Über mich',
  'home.about.more': 'Mehr über mich',
  'portrait.alt': 'Porträt von Maik',

  'about.label': 'Profil',
  'about.title': 'Über mich',
  'about.skills.label': 'Kenntnisse',
  'about.skills.title': 'Schwerpunkte',
  'about.skills.lede': 'Die Bereiche, in denen ich arbeite, und wie sie in der Architektur zusammenlaufen.',
  'about.personal.label': 'Persönlich',
  'about.personal.title': 'Neben der Arbeit',

  'blog.label': 'Artikel',
  'blog.title': 'Blog',
  'blog.lede': '{n} Artikel über .NET, Softwarearchitektur, Domain-Driven Design und Dokumentation.',
  'blog.englishOnly': 'Die Artikel sind auf Englisch.',
  'post.read': 'Lesen',
};

const UI: Record<Lang, Record<UiKey, string>> = { en, de };

/** A translator for one language. `{n}`-style placeholders are filled from `vars`. */
export function useTranslations(lang: Lang) {
  return (key: UiKey, vars: Record<string, string | number> = {}) =>
    UI[lang][key].replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match));
}
