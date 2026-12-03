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

> [!NOTE]
> The project is in development. This first stage sets up the tooling, the brand tokens and the delivery pipeline; the sections are built in the next stages.

The page is a single scroll in Portuguese, designed in Figma around one object: the insurance policy. A deck of policy cards in the hero shuffles through the eight lines of insurance and gets stamped as protected, and the rest of the page follows the same story, from choosing a policy to talking to the broker.

## Features

- Hero with an animated deck of policy cards that responds to the mouse and to touch
- Eight lines of insurance: car, motorcycle, truck, home, condominium, business, life and others
- Three-step explanation of how a quote works
- Claims hotline banner and contact channels
- Quote form that opens WhatsApp with the message already written
- Motion that respects the reduced motion setting of the system

## Tech stack

| Area      | Tools                                                                                            |
| :-------- | :----------------------------------------------------------------------------------------------- |
| Framework | [Astro](https://astro.build/) with [React](https://react.dev/) islands                           |
| Language  | [TypeScript](https://www.typescriptlang.org/)                                                    |
| Styling   | [Tailwind CSS](https://tailwindcss.com/)                                                         |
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
├── layouts/
│   └── BaseLayout.astro    # HTML document shell and metadata
├── lib/                    # Utility functions and their tests
├── pages/
│   └── index.astro         # The landing page
└── styles/
    └── global.css          # Tailwind CSS setup, brand tokens and fonts
```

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
