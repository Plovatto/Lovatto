<div align="center">

# Lovatto Corretora de Seguros

<a href="https://lovatto.plovatto.dev/">View live site</a>
&nbsp;·&nbsp;
<a href="README.pt-BR.md">Versão em português</a>

<br>
<br>

<a href="https://github.com/Plovatto/LovattoCorretora/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/Plovatto/LovattoCorretora/ci.yml?branch=main&style=flat-square&label=CI"></a>
<a href="https://scorecard.dev/viewer/?uri=github.com/Plovatto/LovattoCorretora"><img alt="OpenSSF Scorecard" src="https://img.shields.io/ossf-scorecard/github.com/Plovatto/LovattoCorretora?style=flat-square&label=OpenSSF%20Scorecard&color=brightgreen"></a>
<a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-brightgreen?style=flat-square"></a>
</div>

<br>

<p align="center">Landing page for Lovatto Corretora de Seguros, an insurance broker in Canela, in the Serra Gaúcha region of Brazil. It presents the eight lines of insurance, explains how a quote works and sends every visitor straight to a conversation on WhatsApp.</p>

<br>

<details>
<summary><strong>Table of contents</strong></summary>

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Quality and security](#quality-and-security)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Security](#security)
- [Changelog](#changelog)
- [Author](#author)
- [License](#license)

</details>

## Overview

The page is a single scroll in Portuguese, designed in Figma around one object: the insurance policy. A deck of policy cards in the hero shuffles through the eight lines of insurance and gets stamped as protected, and the rest of the page follows the same story, from choosing a policy to talking to the broker.

## Features

- Hero with an animated deck of policy cards that responds to the mouse and to touch, ending in the PROTEGIDO stamp
- Marquee of crossed tapes followed by the grid of the eight lines of insurance: car, motorcycle, truck, home, condominium, business, life and others
- "How it works" section with a three-step timeline that fills as you scroll
- "Why Lovatto" section with the reasons to choose the broker
- Claims hotline banner
- Contact section with the map, the contact channels and a quote form that opens WhatsApp with the message already written
- Footer with links, social networks and legal information
- Smooth scrolling and motion that respect the reduced motion setting of the system
- English version at [`/en`](https://lovatto.plovatto.dev/en/), chosen only by the URL (no language detection, redirect or switcher), linked to the Portuguese page through `hreflang`; quote e-mails and WhatsApp messages to the broker stay in Portuguese and note the site language

## Tech stack

| Area      | Tools                                                                                            |
| :-------- | :----------------------------------------------------------------------------------------------- |
| Framework | [Astro](https://astro.build/) with [React](https://react.dev/) islands                           |
| Language  | [TypeScript](https://www.typescriptlang.org/)                                                    |
| Styling   | [Tailwind CSS](https://tailwindcss.com/)                                                         |
| Motion    | [Motion](https://motion.dev/) and [Lenis](https://lenis.darkroom.engineering/)                   |
| Fonts     | Plus Jakarta Sans and Instrument Serif via [Fontsource](https://fontsource.org/)                 |
| Testing   | [Vitest](https://vitest.dev/) and [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) |
| Quality   | [ESLint](https://eslint.org/) and [Prettier](https://prettier.io/)                               |

## Quality and security

- Every pull request runs formatting, lint, type check, tests and build in the [CI workflow](.github/workflows/ci.yml)
- [Lighthouse CI](.github/workflows/lighthouse.yml) audits performance, accessibility, best practices and SEO on every pull request
- Pull request titles are validated against the commit convention
- Dependencies and actions are updated by Dependabot, and actions are pinned to commit SHAs
- The [OpenSSF Scorecard](https://scorecard.dev/viewer/?uri=github.com/Plovatto/LovattoCorretora) tracks the supply chain posture

## Getting started

Requires [Node.js](https://nodejs.org/) 24 (see [`.nvmrc`](.nvmrc)) and npm.

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/Plovatto/LovattoCorretora.git
   cd LovattoCorretora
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

The quote form sends an e-mail through a Google Apps Script web app that runs under the broker's Google account (no server and no app password). After sending, the visitor can also continue on WhatsApp. If the script is not configured or fails, the form keeps the data and offers to send it by WhatsApp instead.

1. Go to [script.google.com](https://script.google.com) and create a new project.
2. Paste the contents of [`apps-script/quote-mail.gs`](apps-script/quote-mail.gs) into it.
3. In **Project Settings > Script properties**, add `RECIPIENT_EMAIL` with the address that receives the quotes.
4. Click **Deploy > New deployment**, choose **Web app**, set **Execute as: Me** and **Who has access: Anyone**, then deploy and authorize the script.
5. Copy the web app URL (it ends in `/exec`).
6. For local development, copy [`.env.example`](.env.example) to `.env` and set `PUBLIC_QUOTE_ENDPOINT` to that URL.
7. For the deploy, add a GitHub repository variable named `PUBLIC_QUOTE_ENDPOINT` (**Settings > Secrets and variables > Actions > Variables**) with the same URL.

After editing the script, create a new deployment version (**Deploy > Manage deployments > Edit > New version**) so the `/exec` URL runs the new code. Opening the URL in a browser returns `{"ok":true}` as a health check.

Consumer Google accounts can send about 100 e-mail recipients per day with `MailApp` (1,500 for Google Workspace), according to the [Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas) page. Check that page for the current limits.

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

Read the [contribution guide](CONTRIBUTING.md).

## Security

Report vulnerabilities as described in the [security policy](SECURITY.md).

## Changelog

Changes are listed in the [changelog](CHANGELOG.md).

## Author

Built by [@Plovatto](https://github.com/Plovatto).

## License

Distributed under the [MIT License](LICENSE).
