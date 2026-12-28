import type { Lang } from '../i18n';

/**
 * The Afunto architecture decision shown on the home page: one Maik would
 * make again. The page shows a shortened summary, once per language. The ADR
 * itself exists in English only; the PDF in public/adr/ is the full text,
 * rendered from Afunto's docs/ADRs.
 */
export const AFUNTO_ADR = {
  number: 5,
  date: '2026-07-27',
  source: 'https://github.com/maik-hasler/afunto/blob/main/docs/ADRs/5_map_and_geocoding_request_proxying.adoc',
  pdf: '/adr/afunto-adr-5.pdf',
} as const;

/** The way a request takes, stop by stop, and what the last stop gets to see (it continues that stop's name). */
interface RequestPath {
  label: string;
  stops: string[];
  seen: string;
}

interface AdrSummary {
  title: string;
  status: string;
  before: RequestPath;
  after: RequestPath;
  sections: { label: string; text: string }[];
}

const SUMMARIES: Record<Lang, AdrSummary> = {
  en: {
    title: 'Map tile and geocoding request proxying',
    status: 'Accepted',
    before: {
      label: 'Before',
      stops: ['Browser', 'OpenStreetMap'],
      seen: 'sees the browser’s IP address',
    },
    after: {
      label: 'After',
      stops: ['Browser', 'Backend', 'OpenStreetMap'],
      seen: 'sees the server’s IP address',
    },
    sections: [
      {
        label: 'Context',
        text: 'The browser loaded map tiles and city suggestions straight from OpenStreetMap, so every visitor’s IP address, and their search text, reached a third party. The privacy policy disclosed it; it did not stop it.',
      },
      {
        label: 'Decision',
        text: 'Proxy both through the backend. Two anonymous, rate-limited endpoints forward tiles and city search; tiles are cached for 24 hours.',
      },
      {
        label: 'Consequences',
        text: 'Map and city search now depend on the backend. The tile cache lives in memory per instance; a second instance would need a shared cache.',
      },
      {
        label: 'Rejected',
        text: 'Disclosure only, a self-hosted tile server with Nominatim, and a CDN rewrite.',
      },
    ],
  },
  de: {
    title: 'Karten und Ortssuche über das eigene Backend',
    status: 'Angenommen',
    before: {
      label: 'Vorher',
      stops: ['Browser', 'OpenStreetMap'],
      seen: 'sieht die IP-Adresse des Browsers',
    },
    after: {
      label: 'Nachher',
      stops: ['Browser', 'Backend', 'OpenStreetMap'],
      seen: 'sieht die IP-Adresse des Servers',
    },
    sections: [
      {
        label: 'Kontext',
        text: 'Der Browser lud Kartenkacheln und Ortsvorschläge direkt von OpenStreetMap. So gelangten bei jedem Besuch IP-Adresse und Suchtext an Dritte. Die Datenschutzerklärung legte das offen, verhinderte es aber nicht.',
      },
      {
        label: 'Entscheidung',
        text: 'Beides läuft über das Backend. Zwei anonyme Endpunkte mit Rate-Limit leiten Kacheln und Ortssuche weiter; Kacheln bleiben 24 Stunden im Cache.',
      },
      {
        label: 'Folgen',
        text: 'Karte und Ortssuche hängen jetzt vom Backend ab. Der Kachel-Cache liegt je Instanz im Speicher; eine zweite Instanz bräuchte einen gemeinsamen Cache.',
      },
      {
        label: 'Verworfen',
        text: 'Nur offenlegen, ein eigener Kachelserver mit Nominatim und eine Umleitung per CDN.',
      },
    ],
  },
};

export const getAdrSummary = (lang: Lang): AdrSummary => SUMMARIES[lang];
