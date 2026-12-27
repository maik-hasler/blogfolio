/**
 * The Afunto architecture decision shown on the home page: one Maik would
 * make again. ADRs are written in English, so this stays English on /de/ too.
 * The texts are a shortened excerpt of the original; the PDF in public/adr/
 * is the full ADR, rendered from Afunto's docs/ADRs.
 */
export const AFUNTO_ADR = {
  number: 5,
  title: 'Map tile and geocoding request proxying',
  status: 'Accepted',
  date: '2026-07-27',
  source: 'https://github.com/maik-hasler/afunto/blob/main/docs/ADRs/5_map_and_geocoding_request_proxying.adoc',
  pdf: '/adr/afunto-adr-5.pdf',
  sections: [
    {
      label: 'Context',
      text: 'The browser loaded map tiles and city suggestions straight from OpenStreetMap, so every visitor\'s IP address, and their search text, reached a third party. The privacy policy disclosed it; it did not stop it.',
    },
    {
      label: 'Decision',
      text: 'Proxy both through the backend. Two anonymous, rate-limited endpoints forward tiles and city search; tiles are cached for 24 hours. OpenStreetMap only sees the server\'s IP address.',
    },
    {
      label: 'Consequences',
      text: 'Map and city search now depend on the backend. The tile cache lives in memory per instance; a second instance would need a shared cache.',
    },
  ],
  alternatives: ['Disclosure only', 'Self-hosted tile server and Nominatim', 'CDN rewrite'],
} as const;
