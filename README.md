# Portfolio

Sito statico: **Eleventy** (template HTML) + **Tailwind CSS** + **JavaScript vanilla** (moduli ES).

## Avvio

Serve Node 18 o superiore.

```bash
npm install
npm run dev      # sviluppo: http://localhost:8080 con ricarica automatica
npm run build    # produzione: genera la cartella dist/
```

`dist/` è l'output generato: non si modifica a mano. Anche `src/assets/css/style.css`
è generato da Tailwind: gli stili si cambiano negli altri file CSS.

## Regola d'oro: ogni cosa vive in un solo posto

| Cosa vuoi cambiare | File |
|---|---|
| Nome, email, telefono, showreel | `src/_data/site.js` |
| Voci del menu | `src/_data/navigation.js` |
| Social | `src/_data/socials.js` |
| Testi di "chi sono", servizi, clienti | `src/_data/about.js` |
| Progetti | `src/_data/projects.json` |
| Header (menu in alto) | `src/_includes/sections/header.njk` |
| Footer | `src/_includes/sections/footer.njk` |
| Meta tag, font, CSS nel `<head>` | `src/_includes/sections/head.njk` |
| Struttura comune a tutte le pagine | `src/_includes/layouts/base.njk` |
| Contenitore centrale + titolo delle pagine | `src/_includes/layouts/page.njk` |
| Colori, font, larghezza massima | `tailwind.config.js` |

## Struttura

```
src/
  _data/               dati, un file per argomento
  _includes/
    layouts/           base.njk (scheletro HTML), page.njk (pagine interne)
    sections/          parti fisse: head, header, footer
    components/        pezzi riutilizzabili (macro): media, navigation, lists,
                       filters, project-card, pager, typography
  index.njk            home con griglia e filtro
  project.njk          genera una pagina per ogni progetto
  showreel/ about/ contact/ 404.njk
  assets/
    css/               input.css (ingresso) + base.css, components.css, motion.css
    js/                main.js (ingresso) + modules/menu.js, modules/filter.js
    img/  fonts/       immagini e font
```

## Come funzionano i pezzi

- **Pagina nuova**: crea `src/nome/index.njk` con questo inizio e scrivi solo il contenuto.
  ```
  ---
  layout: layouts/page.njk
  title: Titolo della pagina
  heading: Titolo mostrato in alto (facoltativo)
  permalink: /nome/
  ---
  ```
  Poi aggiungi la voce in `src/_data/navigation.js`.
- **Componente**: è una macro in `src/_includes/components/`. Si usa così:
  ```
  {% from "components/media.njk" import frame %}
  {{ frame(site.showreelVimeoId, "Titolo", null, "Messaggio se manca il video") }}
  ```
  Le macro non vedono le variabili globali: i dati vanno passati come argomenti.
- **Nuovo modulo JS**: crea `src/assets/js/modules/nome.js` con una funzione `export`,
  poi importala e chiamala in `main.js`.
- **Nuovo file CSS**: crealo in `src/assets/css/` e aggiungi un `@import` in `input.css`
  (prima delle righe `@tailwind`).

## Aggiungere un progetto

Copia un blocco in `src/_data/projects.json` e compila `slug`, `title`, `category`,
`vimeoId` (la parte numerica dell'URL Vimeo) e `thumb` (es. `/assets/img/miniatura.jpg`).
Se `thumb` è vuoto compare un gradiente segnaposto.

## Pubblicazione

`npm run build` e carica `dist/` su Netlify, Cloudflare Pages, GitHub Pages o qualsiasi hosting statico.
