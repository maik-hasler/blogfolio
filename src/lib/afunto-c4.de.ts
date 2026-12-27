/**
 * German text for the Afunto diagram in afunto-c4.ts. Keys follow the
 * English data: `level/node` for boxes, `level/from>to` for arrows. A test
 * checks that every box, arrow, and level has an entry here.
 */
export interface C4Translation {
  crumbs: Record<string, string>;
  boundaries: Record<string, string>;
  /** title, tag, sentence */
  nodes: Record<string, [string, string, string]>;
  edges: Record<string, string>;
}

const parts = (level: string, items: [string, string, string][]) =>
  Object.fromEntries(items.map((item, i) => [`${level}/${level}-${i}`, item]));

export const DE: C4Translation = {
  crumbs: {
    context: 'Afunto',
    modules: 'Module',
    'module-opportunities': 'Einsätze',
    'module-engagements': 'Anmeldungen',
    'module-reports': 'Meldungen',
    'module-notifications': 'Mitteilungen',
    'module-organizations': 'Organisationen',
    'module-users': 'Nutzer:innen',
  },
  boundaries: {
    modules: 'Afunto',
    'module-opportunities': 'Einsätze',
    'module-engagements': 'Anmeldungen',
    'module-reports': 'Meldungen',
    'module-notifications': 'Mitteilungen',
    'module-organizations': 'Organisationen',
    'module-users': 'Nutzer:innen',
  },
  nodes: {
    'context/volunteer': ['Freiwillige', 'Person', 'Sucht regionale Einsätze und meldet sich genau für das Zeitfenster an, das passt. Nicht jede Woche, sondern ab und zu.'],
    'context/organizer': ['Organisator:in', 'Person', 'Schreibt Einsätze für die eigene Organisation aus und verwaltet die Anmeldungen.'],
    'context/admin': ['Admin', 'Person', 'Prüft Meldungen zu Missbrauch, sperrt Inhalte oder stellt sie wieder her und verwaltet Nutzer:innen und Organisationen.'],
    'context/afunto': ['Afunto', 'Softwaresystem', 'Verwaltet regionale Einsätze und Anmeldungen und benachrichtigt Freiwillige und Organisator:innen in der App.'],
    'modules/volunteer': ['Freiwillige', 'Person', 'Findet einen Einsatz, meldet sich für ein Zeitfenster an und wird benachrichtigt, wenn sich etwas ändert.'],
    'modules/organizer': ['Organisator:in', 'Person', 'Veröffentlicht Einsätze und führt die eigene Organisation: Mitglieder, Einladungen, Anmeldungen.'],
    'modules/admin': ['Admin', 'Person', 'Arbeitet die Moderationsliste ab und verwaltet Nutzer:innen.'],
    'modules/engagements': ['Anmeldungen', 'Teilnahme', 'An- und Abmeldung, Bestätigung und Absage durch die Organisation, Check-in, Feedback und Kalender. Liest die freien Plätze aus dem Modul Einsätze.'],
    'modules/opportunities': ['Einsätze', 'ausschreiben', 'Der Lebenszyklus eines Einsatzes vom Entwurf bis zur Veröffentlichung, mit Zeitfenstern, Kategorien und Check-in-PINs.'],
    'modules/reports': ['Meldungen', 'Moderation', 'Missbrauchsmeldungen zu Einsätzen, Organisationen und Nutzer:innen sowie die Moderationsliste, über die Admins sie abarbeiten.'],
    'modules/notifications': ['Mitteilungen', 'In-App-Postfach', 'Das Postfach in der App. Mitteilungen entstehen aus Domain-Events anderer Module, deshalb kennt keines dieser Module dieses hier.'],
    'modules/organizations': ['Organisation', 'Mitglieder', 'Profile von Organisationen, Mitgliedschaften und Rollen sowie Einladungen.'],
    'modules/users': ['Nutzer:innen', 'Profile & Admin', 'Profile, Streaks, Erfolge, Kontolöschung und die Verwaltung von Nutzer:innen durch Admins.'],
    ...parts('module-opportunities', [
      ['Lebenszyklus', 'Entwurf bis live', 'Ein Einsatz beginnt als Entwurf, wird veröffentlicht und kann zurückgezogen oder abgesagt werden.'],
      ['Zeitfenster', 'auch Serien', 'Die konkreten Zeitfenster, für die sich Freiwillige anmelden, auch als wiederkehrende Serie.'],
      ['Kategorien & Tags', 'Auffindbarkeit', 'Kategorien und Tags, über die man Einsätze leicht findet.'],
      ['Bannerbilder', 'Medien', 'Ein Bannerbild für jeden Einsatz.'],
      ['Check-in-PINs', 'vor Ort', 'Die PIN, mit der Freiwillige am Tag selbst einchecken.'],
      ['Geocoding', 'Adressen', 'Adressen werden geokodiert, damit ein Einsatz auf der Karte erscheint.'],
    ]),
    ...parts('module-engagements', [
      ['Anmeldung', 'Freiwillige', 'Freiwillige melden sich für ein Zeitfenster an und können sich wieder abmelden.'],
      ['Bestätigung', 'Organisation', 'Die Organisation bestätigt eine Anmeldung oder sagt sie ab.'],
      ['Check-in', 'vor Ort', 'Freiwillige checken am Tag selbst ein.'],
      ['Feedback', 'danach', 'Feedback, sobald der Einsatz vorbei ist.'],
      ['Kalender', 'Überblick', 'Anmeldungen in einem Kalender.'],
    ]),
    ...parts('module-reports', [
      ['Meldungen', 'alle', 'Meldungen gegen Einsätze, Organisationen und Nutzer:innen.'],
      ['Moderationsliste', 'Admin', 'Hier klären Admins Meldungen, indem sie Inhalte sperren oder wiederherstellen.'],
      ['Audit-Log', 'Admin', 'Ein Protokoll administrativer Aktionen, an das nur angehängt wird. Ein eigenes Modul, das Admins lesen.'],
    ]),
    ...parts('module-notifications', [
      ['Aus Events', 'Domain-Events', 'Mitteilungen entstehen aus Domain-Events, nachdem eine Änderung gespeichert ist.'],
      ['Postfach', 'in der App', 'Das Postfach jeder Person in der App.'],
      ['Gelesen-Status', 'pro Nachricht', 'Mitteilungen als gelesen markieren und löschen.'],
      ['Aufbewahrung', 'Aufräumen', 'Alte Mitteilungen werden nach einer Aufbewahrungsfrist entfernt.'],
    ]),
    ...parts('module-organizations', [
      ['Profile', 'öffentliche Seite', 'Das Profil der Organisation, das Freiwillige sehen.'],
      ['Mitgliedschaften', 'Rollen', 'Wer zu einer Organisation gehört und in welcher Rolle.'],
      ['Einladungen', 'beide Seiten', 'Organisator:innen laden ein, senden erneut oder verwerfen; Eingeladene nehmen an oder lehnen ab. Die Seite der Eingeladenen ist ein eigenes kleines Modul.'],
      ['Dashboard', 'Organisation', 'Das Layout des Dashboards für Organisator:innen.'],
    ]),
    ...parts('module-users', [
      ['Profile', 'alle', 'Profile von Nutzer:innen.'],
      ['Streaks', 'Motivation', 'Streaks für regelmäßiges Engagement.'],
      ['Erfolge', 'Abzeichen', 'Abzeichen für Meilensteine, Streaks und versteckte Ziele, vergeben aus Domain-Events. Ein eigenes Modul.'],
      ['Kontolöschung', 'Datenschutz', 'Nutzer:innen können ihr eigenes Konto löschen.'],
      ['Verwaltung', 'Admin', 'Admins verwalten Konten von Nutzer:innen.'],
    ]),
  },
  edges: {
    'context/volunteer>afunto': 'meldet sich an',
    'context/organizer>afunto': 'schreibt aus',
    'context/admin>afunto': 'moderiert',
    'modules/volunteer>engagements': 'meldet sich an',
    'modules/organizer>opportunities': 'veröffentlicht',
    'modules/admin>reports': 'moderiert',
    'modules/notifications>engagements': 'reagiert auf Events',
  },
};
