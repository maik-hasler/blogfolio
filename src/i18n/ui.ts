import type { Lang } from './index';

/** Every UI string, per language. The English set defines the keys. */
const en = {
  'meta.home.title': 'Maik Hasler | Software Architect and Trainer from Oldenburg',
  'meta.home.description': 'Maik Hasler is a software architect, trainer, and IHK examiner in Oldenburg, Germany. Writing about .NET, architecture, and the decisions in between.',
  'meta.about.title': 'About | Maik Hasler',
  'meta.about.description': 'Maik Hasler: software architect, trainer, and IHK examiner in Oldenburg. Career, expertise, and interests.',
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

  'hero.place': '[Oldenburg, Germany]',
  'hero.lede': 'Software architect at VRG GmbH, trainer for software development apprentices, and IHK examiner. I write about .NET, software architecture, and technical decision-making.',
  'hero.blog': 'Read the blog',
  'hero.about': 'About me',

  'c4.aria': 'Interactive architecture diagram of Afunto',
  'c4.label': '[Case study · open source]',
  'c4.title': 'architecture',
  'c4.sub': 'My open-source sandbox, built as a volunteer platform. Explore it from system context down to components.',
  'c4.docs': 'Architecture docs',
  'c4.levels': 'Diagram level',

  'home.afunto.label': 'Case study',
  'home.afunto.title': 'Why Afunto exists',
  'home.posts.label': 'Writing',
  'home.posts.title': 'Latest posts',
  'home.posts.more': 'All posts',
  'home.about.label': '[About]',
  'home.about.title': 'About me',
  'home.about.more': 'More about me',
  'portrait.alt': 'Portrait of Maik',

  'about.label': 'Profile',
  'about.title': 'About',
  'about.career.label': 'Experience',
  'about.career.title': 'Career',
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
  'meta.about.description': 'Maik Hasler: Softwarearchitekt, Ausbilder und IHK-Prüfer in Oldenburg. Werdegang, Schwerpunkte und Interessen.',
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

  'hero.place': '[Oldenburg]',
  'hero.lede': 'Softwarearchitekt bei der VRG GmbH, Ausbilder für Fachinformatiker und IHK-Prüfer. Ich schreibe über .NET, Softwarearchitektur und technische Entscheidungen.',
  'hero.blog': 'Zum Blog',
  'hero.about': 'Über mich',

  'c4.aria': 'Interaktives Architekturdiagramm von Afunto',
  'c4.label': '[Fallbeispiel · Open Source]',
  'c4.title': 'Architektur',
  'c4.sub': 'Meine Open-Source-Sandbox, gebaut als Plattform für Ehrenamtliche. Klick dich vom Systemkontext bis zu den Komponenten.',
  'c4.docs': 'Architekturdoku',
  'c4.levels': 'Diagrammebene',

  'home.afunto.label': 'Fallbeispiel',
  'home.afunto.title': 'Warum es Afunto gibt',
  'home.posts.label': 'Artikel',
  'home.posts.title': 'Neueste Artikel',
  'home.posts.more': 'Alle Artikel',
  'home.about.label': '[Über mich]',
  'home.about.title': 'Über mich',
  'home.about.more': 'Mehr über mich',
  'portrait.alt': 'Porträt von Maik',

  'about.label': 'Profil',
  'about.title': 'Über mich',
  'about.career.label': 'Erfahrung',
  'about.career.title': 'Werdegang',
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
