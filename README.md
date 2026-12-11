# Dott. Nicolò Cicero — Osteopata DO, MSc Ost

Sito statico (HTML, CSS, JavaScript), senza build. Pubblicabile così com'è su Vercel.

## Struttura
- `index.html` — pagina unica con tutte le sezioni
- `assets/css/style.css` — stile (palette, Manrope + Inter, mobile-first)
- `assets/js/main.js` — menu mobile, animazioni, Servizi "Scopri di più", FAQ, form
- `privacy.html` — bozza informative privacy e cookie (da completare)
- `robots.txt`, `sitemap.xml` — da aggiornare con il dominio definitivo

## Da completare prima della pubblicazione definitiva
- Dominio: sostituire `DOMINIO` in `robots.txt`, `sitemap.xml` e nei meta canonical/og:url di `index.html`.
- Dati legali nel footer (P. IVA, iscrizione professionale) e informativa privacy.
- Form: impostare `FORM_ENDPOINT` in `assets/js/main.js` con un servizio di invio sicuro. Finché è vuoto il form non invia nulla.
- Fotografie: le immagini di Hero e Servizi sono foto Unsplash (licenza gratuita) collegate dal CDN Unsplash.
