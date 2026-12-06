<div align="center">
  <a href="https://lovatto.plovatto.dev/">
    <img alt="Lovatto Corretora de Seguros: insurance, made personal. Landing page de uma corretora de seguros em Canela, com oito ramos de seguro, cotação em 3 passos e WhatsApp a um toque, mostrada em um notebook e um celular acima das tags Astro, React, TypeScript e Tailwind CSS" src="./.github/assets/banner.webp" width="100%">
  </a>

  <br>
  <br>

<a href="https://lovatto.plovatto.dev/"><img alt="Ver o site" src="./.github/assets/btn-live-pt.webp" height="48"></a>
&nbsp;
<a href="README.md"><img alt="English version" src="./.github/assets/btn-lang-pt.webp" height="48"></a>

  <br>
  <br>

<a href="https://github.com/Plovatto/Lovatto/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/Plovatto/Lovatto/ci.yml?branch=main&style=flat-square&label=CI"></a>
<a href="https://github.com/Plovatto/Lovatto/actions/workflows/lighthouse.yml"><img alt="Lighthouse" src="https://img.shields.io/github/actions/workflow/status/Plovatto/Lovatto/lighthouse.yml?branch=main&style=flat-square&label=Lighthouse"></a>
<a href="https://scorecard.dev/viewer/?uri=github.com/Plovatto/Lovatto"><img alt="OpenSSF Scorecard" src="https://img.shields.io/ossf-scorecard/github.com/Plovatto/Lovatto?style=flat-square&label=OpenSSF%20Scorecard&color=brightgreen"></a>
<a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/license-MIT-brightgreen?style=flat-square"></a>
</div>

<br>

<p align="center">Landing page da Lovatto Corretora de Seguros, uma corretora em Canela, na Serra Gaúcha. Ela apresenta os oito ramos de seguro, explica como funciona uma cotação e leva cada visitante direto para uma conversa no WhatsApp.</p>

<p align="center"><img alt="" src="./.github/assets/brand-stripe.svg" width="100%" height="8"></p>

<details>
<summary><strong>Sumário</strong></summary>

- [Seguro sob medida](#seguro-sob-medida)
- [Uma rolagem só](#uma-rolagem-só)
- [Feito para qualquer tela](#feito-para-qualquer-tela)
- [Claro e escuro](#claro-e-escuro)
- [Português e inglês](#português-e-inglês)
- [Abra no celular](#abra-no-celular)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Qualidade e segurança](#qualidade-e-segurança)
- [Como executar](#como-executar)
- [Scripts](#scripts)
- [Estrutura do projeto](#estrutura-do-projeto)
- [E-mails de cotação](#e-mails-de-cotação)
- [Deploy](#deploy)
- [Contribuição](#contribuição)
- [Segurança](#segurança)
- [Histórico de versões](#histórico-de-versões)
- [Autoria](#autoria)
- [Licença](#licença)

</details>

## Seguro sob medida

A página foi desenhada no Figma em torno de um objeto: a apólice de seguro. No hero, um deck de apólices passa pelos oito ramos e recebe o carimbo de protegida, e o resto da página segue a mesma história.

<img alt="Visão geral: o logo da Lovatto com o slogan insurance, made personal e as tags mobile-first, 8 tipos de seguro e WhatsApp, o hero no desktop e no celular, um leque de apólices de auto e moto, nota 5.0 no Google com mais de 130 avaliações e o endereço lovatto.plovatto.dev" src="./.github/assets/overview.webp" width="100%">

## Uma rolagem só

Da escolha da apólice à conversa com a corretora, em cinco seções.

<img alt="Cinco celulares com as seções em ordem: o hero com o deck de apólices, as abas de seguro com o cartão de auto, a linha do tempo de três passos, o plantão de sinistro e o formulário de cotação em três páginas abaixo do mapa" src="./.github/assets/sections.webp" width="100%">

<img alt="A seção de seguros no desktop, com o check-up de um minuto, a lista dos oito ramos e o cartão de auto carimbado como protegido, ao lado de dois celulares com a mesma seção e a linha do tempo dos passos" src="./.github/assets/devices.webp" width="100%">

## Feito para qualquer tela

O mesmo conteúdo e as mesmas animações, de um celular de 390 px a um desktop de 1440 px.

<img alt="A seção de seguros em um celular e em um navegador de desktop, com o cartão de auto, a lista de ramos e o botão de conversa com a Simone" src="./.github/assets/responsive.webp" width="100%">

## Claro e escuro

Um botão de tema no menu, salvo no dispositivo.

<img alt="O hero e a seção de seguros lado a lado no tema claro e no tema escuro, no desktop e no celular" src="./.github/assets/light-dark.webp" width="100%">

## Português e inglês

Um código só, com o idioma escolhido pela URL e ligado por `hreflang`. Não há detecção nem redirecionamento.

<img alt="O mesmo hero em português em lovatto.plovatto.dev e em inglês em lovatto.plovatto.dev/en" src="./.github/assets/bilingual.webp" width="100%">

## Abra no celular

<a href="https://lovatto.plovatto.dev/"><img alt="Abra no celular: um QR code para lovatto.plovatto.dev, ao lado dos endereços em português e inglês e de uma nota de que o formulário de cotação abre o WhatsApp com a mensagem pronta" src="./.github/assets/demo-pt.webp" width="100%"></a>

## Funcionalidades

- Hero com um deck animado de apólices que responde ao mouse e ao toque, terminando no carimbo PROTEGIDO
- Marquee de fitas cruzadas seguido da grade com os oito ramos de seguro: auto, moto, caminhão, residencial, condomínio, empresarial, vida e diversos
- Seção "Como funciona" com uma linha do tempo de três passos que se preenche ao rolar a página
- Seção "Por que a Lovatto" com os motivos para escolher a corretora
- Banner do plantão de sinistro
- Seção de contato com o mapa, os canais de contato e um formulário de cotação que envia um e-mail e abre o WhatsApp com a mensagem pronta
- Rodapé com links, redes sociais e informações legais
- Temas claro e escuro, salvos no dispositivo
- Rolagem suave e animações que respeitam a preferência de movimento reduzido do sistema
- Versão em inglês em [`/en`](https://lovatto.plovatto.dev/en/), escolhida só pela URL e ligada à página em português por `hreflang`; os e-mails de cotação e as mensagens de WhatsApp para a corretora continuam em português e informam o idioma do site

## Tecnologias

<img alt="O que tem por baixo: Astro 7 com ilhas de React 19, TypeScript 6 com checagem estrita, Tailwind CSS 4 com tokens da marca, Motion e Lenis respeitando o movimento reduzido, Vitest, ESLint e Prettier com Lighthouse CI, Google Apps Script para os e-mails de cotação com o WhatsApp como alternativa, e GitHub Pages publicado pelo GitHub Actions" src="./.github/assets/tech-stack.webp" width="100%">

<details>
<summary>Ver em tabela</summary>

| Área       | Ferramentas                                                                                    |
| :--------- | :--------------------------------------------------------------------------------------------- |
| Framework  | [Astro](https://astro.build/) com ilhas de [React](https://react.dev/)                         |
| Linguagem  | [TypeScript](https://www.typescriptlang.org/)                                                  |
| Estilo     | [Tailwind CSS](https://tailwindcss.com/)                                                       |
| Animação   | [Motion](https://motion.dev/) e [Lenis](https://lenis.darkroom.engineering/)                   |
| Fontes     | Plus Jakarta Sans, Instrument Serif e IBM Plex Mono via [Fontsource](https://fontsource.org/)  |
| Testes     | [Vitest](https://vitest.dev/) e [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) |
| Qualidade  | [ESLint](https://eslint.org/) e [Prettier](https://prettier.io/)                               |
| Formulário | [Google Apps Script](https://developers.google.com/apps-script) para os e-mails de cotação     |
| Deploy     | [GitHub Pages](https://pages.github.com/) pelo GitHub Actions                                  |

</details>

## Qualidade e segurança

- Todo pull request roda formatação, lint, checagem de tipos, testes e build no [workflow de CI](.github/workflows/ci.yml)
- O [Lighthouse CI](.github/workflows/lighthouse.yml) audita desempenho, acessibilidade, boas práticas e SEO em todo pull request
- Os títulos dos pull requests são validados pela convenção de commits
- Dependências e actions são atualizadas pelo Dependabot, as actions são fixadas por SHA, e atualizações patch e minor entram sozinhas depois que os checks passam
- O [OpenSSF Scorecard](https://scorecard.dev/viewer/?uri=github.com/Plovatto/Lovatto) acompanha a segurança da cadeia de suprimentos

## Como executar

Requer [Node.js](https://nodejs.org/) 24 (veja o [`.nvmrc`](.nvmrc)) e npm.

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/Plovatto/Lovatto.git
   cd Lovatto
   npm install
   ```

2. Inicie o servidor de desenvolvimento e abra <http://localhost:4321>:

   ```bash
   npm run dev
   ```

## Scripts

| Comando                | Descrição                                           |
| :--------------------- | :-------------------------------------------------- |
| `npm run dev`          | Inicia o servidor de desenvolvimento                |
| `npm run build`        | Roda a checagem de tipos e gera o build de produção |
| `npm run preview`      | Serve o build de produção localmente                |
| `npm run lint`         | Roda o ESLint                                       |
| `npm run typecheck`    | Roda a checagem de tipos                            |
| `npm test`             | Roda os testes                                      |
| `npm run test:watch`   | Roda os testes em modo de observação                |
| `npm run format`       | Formata o código com o Prettier                     |
| `npm run format:check` | Confere a formatação sem alterar arquivos           |
| `npm run lighthouse`   | Roda o Lighthouse CI no build de produção           |

## Estrutura do projeto

Cada parte da página fica na sua própria pasta, e o conteúdo fica em `data/` e `i18n/`, separado da marcação.

<img alt="Estrutura do projeto: a pasta src com componentes para hero, seguros, seções, sinistro, contato e animação, além de data, i18n, layouts, lib, pages e styles" src="./.github/assets/structure.webp" width="100%">

<details>
<summary>Ver a árvore de pastas</summary>

```text
src/
├── components/
│   ├── claims/             # Banner do plantão de sinistro
│   ├── contact/            # Mapa, canais de contato e formulário de cotação
│   ├── hero/               # Hero com o deck de apólices e o carimbo PROTEGIDO
│   ├── hooks/              # Hooks React compartilhados
│   ├── icons/              # Sprite de ícones e componentes
│   ├── insurance/          # Grade e cartões dos ramos de seguro
│   ├── marquee/            # Faixa de fitas cruzadas
│   ├── motion/             # Configuração compartilhada do Motion e curvas
│   └── sections/           # Como funciona e Por que a Lovatto
├── data/                   # Conteúdo: seguros, passos, contato e navegação
├── i18n/                   # Dicionários (o pt é a fonte), traduções em inglês e utilitários de idioma
├── layouts/
│   └── BaseLayout.astro    # Estrutura do documento HTML e metadados
├── lib/                    # Funções utilitárias e seus testes
├── pages/
│   ├── index.astro         # A landing page em português
│   └── en/index.astro      # A mesma página em inglês
└── styles/                 # Configuração do Tailwind CSS, tokens da marca, fontes e estilos das seções
```

</details>

## E-mails de cotação

O formulário de cotação envia um e-mail por meio de um web app do Google Apps Script, que roda na conta Google da corretora, sem servidor e sem senha de app. Depois de enviar, a pessoa também pode continuar pelo WhatsApp. Se o script não estiver configurado ou falhar, o formulário mantém os dados e oferece o envio pelo WhatsApp.

<details>
<summary>Como configurar o script</summary>

1. Acesse [script.google.com](https://script.google.com) e crie um novo projeto.
2. Cole nele o conteúdo de [`apps-script/quote-mail.gs`](apps-script/quote-mail.gs).
3. Em **Configurações do projeto > Propriedades do script**, adicione `RECIPIENT_EMAIL` com o endereço que recebe as cotações.
4. Clique em **Implantar > Nova implantação**, escolha **App da Web**, defina **Executar como: Eu** e **Quem pode acessar: Qualquer pessoa**, implante e autorize o script.
5. Copie a URL do app da Web (termina em `/exec`).
6. No desenvolvimento local, copie [`.env.example`](.env.example) para `.env` e defina `PUBLIC_QUOTE_ENDPOINT` com essa URL.
7. No deploy, crie uma variável de repositório do GitHub chamada `PUBLIC_QUOTE_ENDPOINT` (**Settings > Secrets and variables > Actions > Variables**) com a mesma URL.

Depois de editar o script, crie uma nova versão da implantação (**Implantar > Gerenciar implantações > Editar > Nova versão**) para que a URL `/exec` rode o código novo. Abrir a URL no navegador retorna `{"ok":true}` como teste de saúde.

Contas Google pessoais podem enviar cerca de 100 destinatários de e-mail por dia com o `MailApp` (1.500 no Google Workspace), segundo a página de [cotas do Apps Script](https://developers.google.com/apps-script/guides/services/quotas). Confira nessa página os limites atuais.

</details>

## Deploy

<details>
<summary>Como o site é publicado no GitHub Pages</summary>

O deploy roda pelo workflow [`deploy.yml`](.github/workflows/deploy.yml). A cada push na `main`, ele gera o build do projeto e publica a pasta `dist`.

O site é servido no domínio próprio `lovatto.plovatto.dev`, então o Astro usa o caminho base na raiz. Para publicar, crie um registro DNS `CNAME` de `lovatto` para `plovatto.github.io` e configure o GitHub:

```text
Settings > Pages > Build and deployment > Source: GitHub Actions
Settings > Pages > Custom domain: lovatto.plovatto.dev
```

</details>

## Contribuição

Leia o [guia de contribuição](CONTRIBUTING.md) e o [código de conduta](CODE_OF_CONDUCT.md).

## Segurança

Reporte vulnerabilidades como descrito na [política de segurança](SECURITY.md).

## Histórico de versões

As mudanças estão no [changelog](CHANGELOG.md).

## Autoria

Feito por [@Plovatto](https://github.com/Plovatto).

## Licença

Distribuído sob a [licença MIT](LICENSE).
