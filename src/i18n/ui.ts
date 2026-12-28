import type { Lang } from './index';

/** Every UI string, per language. The English set defines the keys. */
const en = {
  'meta.home.title': 'Maik Hasler | Software Architect and Trainer from Oldenburg',
  'meta.home.description': 'Maik Hasler is a software architect, trainer, and IHK examiner in Oldenburg, Germany. Writing about .NET, architecture, and the decisions in between.',
  'meta.blog.title': 'Blog | Maik Hasler',
  'meta.blog.description': 'Posts by Maik Hasler about .NET, software architecture, domain-driven design, and documentation.',

  'nav.main': 'Main navigation',
  'nav.home': 'Home',
  'nav.blog': 'Blog',
  'nav.homeLink': ', home',
  'nav.skip': 'Skip to content',
  'lang.switch': 'Deutsch',
  'lang.switchShort': 'DE',

  'search.open': 'Search posts',
  'search.label': 'Search',
  'search.placeholder': 'Search posts',
  'search.query': 'Search posts by title, topic, or tag',
  'search.close': 'Close',
  'search.results': 'Results',
  'search.count': 'Results: {n}. Press Enter to open the first.',
  'search.none': 'No results',
  'search.noneLong': 'No posts match that search.',

  'theme.toDark': 'Switch to dark theme',
  'theme.toLight': 'Switch to light theme',

  'footer.nav': 'Footer navigation',
  'footer.rss': 'RSS feed',
  'footer.sitemap': 'Sitemap',
  'footer.source': 'Source code',
  'footer.place': 'Oldenburg, Germany',
  'common.newTab': ' (opens in a new tab)',

  'hero.lede': 'Software architect at VRG GmbH, trainer and examiner for software development apprentices.',
  'hero.blog': 'Read the blog',
  'hero.about': 'About me',

  'c4.aria': 'Interactive architecture diagram of Afunto',
  'c4.heading': 'Explore {name}.',
  'c4.close': 'Close',
  'c4.sub': 'One of my side projects: an open-source platform for spontaneous volunteering that meets local needs. Click a box to look inside.',
  'c4.docs': 'Architecture docs',
  'adr.text': 'One decision I would make again: maps and city search run through Afunto’s own backend, so OpenStreetMap never sees a visitor’s IP address.',
  'adr.full': 'Map ADR (PDF)',
  'afunto.talk': 'Talk slides (PDF, German)',
  'preview.aria': 'Afunto screens',
  'preview.home': 'Home',
  'preview.home.alt': 'Afunto home page: a search for opportunities, three opportunity cards, a section for organizations, the founder’s note, FAQ, and footer.',
  'preview.opportunity': 'Opportunity',
  'preview.opportunity.alt': 'An opportunity page in Afunto: title and description, a photo, tags, available time slots, and a sign-up box with spots left.',
  'preview.caption': 'The real app, filled with sample data. Scroll around or switch tabs.',
  'preview.expand': 'Enlarge preview',
  'khaart.screens': 'Khaart on my phone, with my own collection. Tap a screen to see it large.',
  'khaart.lager': 'Storage',
  'khaart.search': 'Search',
  'khaart.picklist': 'Pick list',
  'khaart.open': 'Enlarge',
  'khaart.lager.alt': 'Khaart storage view: 7,277 cards, an inbox of 49 cards to sort in, and a list of boxes, some with fill bars.',
  'khaart.search.alt': 'Khaart search: a search field, filters, and a list of cards with set, language, condition, and box.',
  'khaart.picklist.alt': 'Khaart pick list: two cards to take out, grouped by box, with a button to remove them from storage.',
  'preview.shrink': 'Shrink preview',
  'c4.levels': 'Diagram level',

  'home.afunto.title': 'Why Afunto exists',
  'home.projects.title': 'Other projects',
  'home.projects.private': 'Private for now',
  'home.posts.title': 'Latest posts',
  'home.posts.more': 'All posts',
  'home.about.title': 'About me',
  'portrait.alt': 'Portrait of Maik',


  'blog.title': 'Blog',
  'blog.lede': '{n} posts on .NET, software architecture, domain-driven design, and documentation.',
  'blog.englishOnly': '',
  'post.read': 'Read',
  'post.contents': 'Contents',
  'post.inThisPost': 'In this post',
  'post.more': 'More posts',
  'post.older': 'Older post',
  'post.newer': 'Newer post',
};

export type UiKey = keyof typeof en;

const de: Record<UiKey, string> = {
  'meta.home.title': 'Maik Hasler | Softwarearchitekt und Ausbilder aus Oldenburg',
  'meta.home.description': 'Maik Hasler ist Softwarearchitekt, Ausbilder und IHK-Prüfer in Oldenburg. Er schreibt über .NET, Softwarearchitektur und technische Entscheidungen.',
  'meta.blog.title': 'Blog | Maik Hasler',
  'meta.blog.description': 'Artikel von Maik Hasler über .NET, Softwarearchitektur, Domain-Driven Design und Dokumentation.',

  'nav.main': 'Hauptnavigation',
  'nav.home': 'Start',
  'nav.blog': 'Blog',
  'nav.homeLink': ', Startseite',
  'nav.skip': 'Zum Inhalt springen',
  'lang.switch': 'English',
  'lang.switchShort': 'EN',

  'search.open': 'Artikel durchsuchen',
  'search.label': 'Suche',
  'search.placeholder': 'Artikel suchen',
  'search.query': 'Artikel nach Titel, Thema oder Tag suchen',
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

  'hero.lede': 'Softwarearchitekt bei der VRG GmbH, Ausbilder und IHK-Prüfer für Fachinformatiker für Anwendungsentwicklung.',
  'hero.blog': 'Zum Blog',
  'hero.about': 'Über mich',

  'c4.aria': 'Interaktives Architekturdiagramm von Afunto',
  'c4.heading': 'Entdecke {name}.',
  'c4.close': 'Schließen',
  'c4.sub': 'Eines meiner Nebenprojekte: eine Open-Source-Plattform für spontanes Ehrenamt, das Bedarf vor Ort deckt. Klicke auf eine Box, um hineinzusehen.',
  'c4.docs': 'Architekturdoku',
  'adr.text': 'Eine Entscheidung würde ich wieder so treffen: Karten und Ortssuche laufen über das eigene Backend, damit OpenStreetMap keine IP-Adressen von Besuchern sieht.',
  'adr.full': 'Karten-ADR (PDF, Englisch)',
  'afunto.talk': 'Tech-Talk-Folien (PDF)',
  'preview.aria': 'Ansichten von Afunto',
  'preview.home': 'Startseite',
  'preview.home.alt': 'Startseite von Afunto: Suche nach Einsätzen, drei Einsatzkarten, ein Bereich für Organisationen, eine Notiz des Gründers, FAQ und Footer.',
  'preview.opportunity': 'Einsatz',
  'preview.opportunity.alt': 'Eine Einsatzseite in Afunto: Titel und Beschreibung, ein Foto, Tags, freie Zeitfenster und ein Anmeldekasten mit freien Plätzen.',
  'preview.caption': 'Die echte App, mit Beispieldaten gefüllt. Einfach scrollen oder Tab wechseln.',
  'preview.expand': 'Vorschau vergrößern',
  'khaart.screens': 'Khaart auf meinem Handy, mit meiner eigenen Sammlung. Tippe auf einen Screen, um ihn groß zu sehen.',
  'khaart.lager': 'Lager',
  'khaart.search': 'Suche',
  'khaart.picklist': 'Pickliste',
  'khaart.open': 'Vergrößern',
  'khaart.lager.alt': 'Lageransicht von Khaart: 7.277 Karten, ein Eingang mit 49 Karten zum Einsortieren und eine Liste der Boxen, einige mit Füllstand.',
  'khaart.search.alt': 'Suche in Khaart: ein Suchfeld, Filter und eine Kartenliste mit Set, Sprache, Zustand und Box.',
  'khaart.picklist.alt': 'Pickliste in Khaart: zwei Karten zum Entnehmen, nach Box gruppiert, mit einem Knopf zum Entnehmen.',
  'preview.shrink': 'Vorschau verkleinern',
  'c4.levels': 'Diagrammebene',

  'home.afunto.title': 'Warum es Afunto gibt',
  'home.projects.title': 'Weitere Projekte',
  'home.projects.private': 'Noch privat',
  'home.posts.title': 'Neueste Artikel',
  'home.posts.more': 'Alle Artikel',
  'home.about.title': 'Über mich',
  'portrait.alt': 'Porträt von Maik',


  'blog.title': 'Blog',
  'blog.lede': '{n} Artikel über .NET, Softwarearchitektur, Domain-Driven Design und Dokumentation.',
  'blog.englishOnly': 'Die Artikel sind auf Englisch.',
  'post.read': 'Lesen',
  'post.contents': 'Inhalt',
  'post.inThisPost': 'In diesem Artikel',
  'post.more': 'Weitere Artikel',
  'post.older': 'Älterer Artikel',
  'post.newer': 'Neuerer Artikel',
};

const UI: Record<Lang, Record<UiKey, string>> = { en, de };

/** A translator for one language. `{n}`-style placeholders are filled from `vars`. */
export function useTranslations(lang: Lang) {
  return (key: UiKey, vars: Record<string, string | number> = {}) =>
    UI[lang][key].replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match));
}
