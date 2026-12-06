<div align="center">
  <a href="https://lovatto.plovatto.dev/en/">
    <img alt="Lovatto Corretora de Seguros: insurance, made personal. Landing page for an insurance broker in Canela, Brazil, with eight lines of insurance, a 3-step quote and WhatsApp one tap away, shown on a laptop and a phone above the Astro, React, TypeScript and Tailwind CSS tags" src="./.github/assets/banner.webp" width="100%">
  </a>

  <br>
  <br>

<a href="https://lovatto.plovatto.dev/en/"><img alt="View live site" src="./.github/assets/btn-live-en.webp" height="48"></a>
&nbsp;
<a href="README.pt-BR.md"><img alt="Versão em português" src="./.github/assets/btn-lang-en.webp" height="48"></a>

  <br>
  <br>

<a href="https://github.com/Plovatto/Lovatto/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/Plovatto/Lovatto/ci.yml?branch=main&style=flat-square&label=CI"></a>
<a href="https://github.com/Plovatto/Lovatto/actions/workflows/lighthouse.yml"><img alt="Lighthouse" src="https://img.shields.io/github/actions/workflow/status/Plovatto/Lovatto/lighthouse.yml?branch=main&style=flat-square&label=Lighthouse"></a>
<a href="https://scorecard.dev/viewer/?uri=github.com/Plovatto/Lovatto"><img alt="OpenSSF Scorecard" src="https://img.shields.io/ossf-scorecard/github.com/Plovatto/Lovatto?style=flat-square&label=OpenSSF%20Scorecard&color=brightgreen"></a>
<a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-brightgreen?style=flat-square"></a>
</div>

<br>

<p align="center">Landing page for Lovatto Corretora de Seguros, an insurance broker in Canela, in the Serra Gaúcha region of Brazil. It presents the eight lines of insurance, explains how a quote works and sends every visitor straight to a conversation on WhatsApp.</p>

<p align="center"><img alt="" src="./.github/assets/brand-stripe.svg" width="100%" height="8"></p>

<details>
<summary><strong>Table of contents</strong></summary>

- [Insurance, made personal](#insurance-made-personal)
- [One scroll](#one-scroll)
- [Built for every screen](#built-for-every-screen)
- [Light and dark](#light-and-dark)
- [Portuguese and English](#portuguese-and-english)
- [Open it on your phone](#open-it-on-your-phone)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Quality and security](#quality-and-security)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Quote e-mails](#quote-e-mails)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Security](#security)
- [Changelog](#changelog)
- [Author](#author)
- [License](#license)

</details>

## Insurance, made personal

The page was designed in Figma around one object: the insurance policy. A deck of policy cards in the hero shuffles through the eight lines of insurance and gets stamped as protected, and the rest of the page follows the same story.

<img alt="Overview: the Lovatto logo with the tagline insurance, made personal and the mobile-first, 8 insurance types and WhatsApp CTA tags, the hero on desktop and on a phone, a fan of policy cards for auto and motorcycle, a 5.0 Google rating from more than 130 reviews, and the live address lovatto.plovatto.dev" src="./.github/assets/overview.webp" width="100%">

## One scroll

From choosing a policy to talking to the broker, in five sections.

<img alt="Five phones showing the sections in order: the hero with the policy deck, the insurance tabs with the auto card, the three-step timeline, the claims hotline, and the three-page quote form under the map" src="./.github/assets/sections.webp" width="100%">

<img alt="The insurance section on desktop, with the one-minute check-up, the list of the eight lines and the auto card stamped as protected, next to two phones with the same section and the steps timeline" src="./.github/assets/devices.webp" width="100%">

## Built for every screen

The same content and motion from a 390 px phone to a 1440 px desktop.

<img alt="The insurance section on a phone and on a desktop browser, with the auto card, the list of insurance types and the Chat with Simone button" src="./.github/assets/responsive.webp" width="100%">

## Light and dark

A theme toggle in the menu, saved on the device.

<img alt="The hero and the insurance section side by side in the light theme and the dark theme, on desktop and on a phone" src="./.github/assets/light-dark.webp" width="100%">

## Portuguese and English

One codebase, with the language chosen by the URL and linked with `hreflang`. There is no detection and no redirect.

<img alt="The same hero in Portuguese at lovatto.plovatto.dev and in English at lovatto.plovatto.dev/en" src="./.github/assets/bilingual.webp" width="100%">

## Open it on your phone

<a href="https://lovatto.plovatto.dev/en/"><img alt="Open it on your phone: a QR code for lovatto.plovatto.dev/en, next to the Portuguese and English addresses and a note that the quote form opens WhatsApp with the message already written" src="./.github/assets/demo-en.webp" width="100%"></a>

## Features

- Hero with an animated deck of policy cards that responds to the mouse and to touch, ending in the PROTEGIDO stamp
- Marquee of crossed tapes followed by the grid of the eight lines of insurance: car, motorcycle, truck, home, condominium, business, life and others
- "How it works" section with a three-step timeline that fills as you scroll
- "Why Lovatto" section with the reasons to choose the broker
- Claims hotline banner
- Contact section with the map, the contact channels and a quote form that sends an e-mail and opens WhatsApp with the message already written
- Footer with links, social networks and legal information
- Light and dark themes, saved on the device
- Smooth scrolling and motion that respect the reduced motion setting of the system
- English version at [`/en`](https://lovatto.plovatto.dev/en/), chosen only by the URL and linked to the Portuguese page through `hreflang`; quote e-mails and WhatsApp messages to the broker stay in Portuguese and note the site language

## Tech stack

<img alt="What's under the hood: Astro 7 with React 19 islands, TypeScript 6 with a strict type check, Tailwind CSS 4 with brand tokens, Motion and Lenis respecting reduced motion, Vitest, ESLint and Prettier with Lighthouse CI, Google Apps Script for quote e-mails with a WhatsApp fallback, and GitHub Pages deployed by GitHub Actions" src="./.github/assets/tech-stack.webp" width="100%">

<details>
<summary>View as a table</summary>

| Area      | Tools                                                                                            |
| :-------- | :----------------------------------------------------------------------------------------------- |
| Framework | [Astro](https://astro.build/) with [React](https://react.dev/) islands                           |
| Language  | [TypeScript](https://www.typescriptlang.org/)                                                    |
| Styling   | [Tailwind CSS](https://tailwindcss.com/)                                                         |
| Motion    | [Motion](https://motion.dev/) and [Lenis](https://lenis.darkroom.engineering/)                   |
| Fonts     | Plus Jakarta Sans, Instrument Serif and IBM Plex Mono via [Fontsource](https://fontsource.org/)  |
| Testing   | [Vitest](https://vitest.dev/) and [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) |
| Quality   | [ESLint](https://eslint.org/) and [Prettier](https://prettier.io/)                               |
| Forms     | [Google Apps Script](https://developers.google.com/apps-script) for quote e-mails                |
| Deploy    | [GitHub Pages](https://pages.github.com/) through GitHub Actions                                 |

</details>

## Quality and security

- Every pull request runs formatting, lint, type check, tests and build in the [CI workflow](.github/workflows/ci.yml)
- [Lighthouse CI](.github/workflows/lighthouse.yml) audits performance, accessibility, best practices and SEO on every pull request
- Pull request titles are validated against the commit convention
- Dependencies and actions are updated by Dependabot, actions are pinned to commit SHAs, and patch and minor updates merge on their own once the checks pass
- The [OpenSSF Scorecard](https://scorecard.dev/viewer/?uri=github.com/Plovatto/Lovatto) tracks the supply chain posture

## Getting started

Requires [Node.js](https://nodejs.org/) 24 (see [`.nvmrc`](.nvmrc)) and npm.

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/Plovatto/Lovatto.git
   cd Lovatto
   npm install
   ```

2. Start the development server and open <http://localhost:4321>:

   ```bash
   npm run dev
   ```

## Scripts

| Command                | Description                                          |
| :--------------------- | :--------------------------------------------------- |
| `npm run dev`          | Starts the development server                        |
| `npm run build`        | Runs the type check and creates the production build |
| `npm run preview`      | Serves the production build locally                  |
| `npm run lint`         | Runs ESLint                                          |
| `npm run typecheck`    | Runs the type check                                  |
| `npm test`             | Runs the tests                                       |
| `npm run test:watch`   | Runs the tests in watch mode                         |
| `npm run format`       | Formats the code with Prettier                       |
| `npm run format:check` | Checks formatting without changing files             |
| `npm run lighthouse`   | Runs Lighthouse CI against the production build      |

## Project structure

Each part of the page lives in its own folder, and the content sits in `data/` and `i18n/`, apart from the markup.

<img alt="Project structure: the src folder with components for the hero, insurance, sections, claims, contact and motion, plus data, i18n, layouts, lib, pages and styles" src="./.github/assets/structure.webp" width="100%">

<details>
<summary>View the folder tree</summary>

```text
src/
├── components/
│   ├── claims/             # Claims hotline banner
│   ├── contact/            # Map, contact channels and quote form
│   ├── hero/               # Hero with the policy deck and the PROTEGIDO stamp
│   ├── hooks/              # Shared React hooks
│   ├── icons/              # Icon sprite and components
│   ├── insurance/          # Insurance grid and cards
│   ├── marquee/            # Crossed tapes band
│   ├── motion/             # Shared Motion setup and easings
│   └── sections/           # How it works and Why Lovatto
├── data/                   # Content: insurances, steps, contact and navigation
├── i18n/                   # Dictionaries (pt is the source), English overlays and locale helpers
├── layouts/
│   └── BaseLayout.astro    # HTML document shell and metadata
├── lib/                    # Utility functions and their tests
├── pages/
│   ├── index.astro         # The landing page in Portuguese
│   └── en/index.astro      # The same page in English
└── styles/                 # Tailwind CSS setup, brand tokens, fonts and section styles
```

</details>

## Quote e-mails

The quote form sends an e-mail through a Google Apps Script web app that runs under the broker's Google account, with no server and no app password. After sending, the visitor can also continue on WhatsApp. If the script is not configured or fails, the form keeps the data and offers to send it by WhatsApp instead.

<details>
<summary>How to set up the script</summary>

1. Go to [script.google.com](https://script.google.com) and create a new project.
2. Paste the contents of [`apps-script/quote-mail.gs`](apps-script/quote-mail.gs) into it.
3. In **Project Settings > Script properties**, add `RECIPIENT_EMAIL` with the address that receives the quotes.
4. Click **Deploy > New deployment**, choose **Web app**, set **Execute as: Me** and **Who has access: Anyone**, then deploy and authorize the script.
5. Copy the web app URL (it ends in `/exec`).
6. For local development, copy [`.env.example`](.env.example) to `.env` and set `PUBLIC_QUOTE_ENDPOINT` to that URL.
7. For the deploy, add a GitHub repository variable named `PUBLIC_QUOTE_ENDPOINT` (**Settings > Secrets and variables > Actions > Variables**) with the same URL.

After editing the script, create a new deployment version (**Deploy > Manage deployments > Edit > New version**) so the `/exec` URL runs the new code. Opening the URL in a browser returns `{"ok":true}` as a health check.

Consumer Google accounts can send about 100 e-mail recipients per day with `MailApp` (1,500 for Google Workspace), according to the [Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas) page. Check that page for the current limits.

</details>

## Deployment

<details>
<summary>How the site is published to GitHub Pages</summary>

Deployment runs through the [`deploy.yml`](.github/workflows/deploy.yml) workflow. On every push to `main`, it builds the project and publishes the `dist` folder.

The site is served on the custom domain `lovatto.plovatto.dev`, so Astro uses the root base path. To publish, create a `CNAME` DNS record from `lovatto` to `plovatto.github.io` and configure GitHub:

```text
Settings > Pages > Build and deployment > Source: GitHub Actions
Settings > Pages > Custom domain: lovatto.plovatto.dev
```

</details>

## Contributing

Read the [contribution guide](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md).

## Security

Report vulnerabilities as described in the [security policy](SECURITY.md).

## Changelog

Changes are listed in the [changelog](CHANGELOG.md).

## Author

Built by [@Plovatto](https://github.com/Plovatto).

## License

Distributed under the [MIT License](LICENSE).
