# Anurag Tiwari — Portfolio

A responsive React portfolio for Anurag Tiwari, a mobile application developer. It includes an interactive iOS and Android component studio, project showcases with playable BoxMaster and CrazyToe demos, experience, education, and contact details.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local development

```sh
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Production

```sh
npm run lint
npm run build
npm run preview
```

The production site is generated in `dist/`. The preview command serves that build locally.

## Project structure

- `src/components/` contains the page sections and interactive game demos.
- `src/assets/` contains the portrait and project images.
- `index.html` contains the page metadata and React entry point.
- `vite.config.js` configures Vite and the React SWC plugin.
