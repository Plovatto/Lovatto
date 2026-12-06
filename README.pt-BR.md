<div align="center">

# Lovatto Corretora de Seguros

<a href="https://lovatto.plovatto.dev/">Ver o site</a>
&nbsp;·&nbsp;
<a href="README.md">English version</a>

<br>
<br>

<a href="https://github.com/Plovatto/LovattoCorretora/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/Plovatto/LovattoCorretora/ci.yml?branch=main&style=flat-square&label=CI"></a>
<a href="https://scorecard.dev/viewer/?uri=github.com/Plovatto/LovattoCorretora"><img alt="OpenSSF Scorecard" src="https://img.shields.io/ossf-scorecard/github.com/Plovatto/LovattoCorretora?style=flat-square&label=OpenSSF%20Scorecard&color=brightgreen"></a>
<a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/license-MIT-brightgreen?style=flat-square"></a>
</div>

<br>

<p align="center">Landing page da Lovatto Corretora de Seguros, corretora de Canela, na Serra Gaúcha. Apresenta os oito ramos de seguro, explica como funciona a cotação e leva cada visitante direto para uma conversa no WhatsApp.</p>

<br>

<details>
<summary><strong>Sumário</strong></summary>

- [Visão geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Qualidade e segurança](#qualidade-e-segurança)
- [Como executar](#como-executar)
- [Scripts](#scripts)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Deploy](#deploy)
- [Contribuição](#contribuição)
- [Segurança](#segurança)
- [Histórico de versões](#histórico-de-versões)
- [Autoria](#autoria)
- [Licença](#licença)

</details>

## Visão geral

A página é uma rolagem única em português, desenhada no Figma em torno de um objeto: a apólice de seguro. No hero, um deck de apólices passa pelos oito ramos e cada uma recebe o carimbo de protegida, e o resto da página segue a mesma história, da escolha do seguro à conversa com a corretora.

## Funcionalidades

- Hero com um deck animado de apólices que responde ao mouse e ao toque, terminando no carimbo PROTEGIDO
- Marquee de fitas cruzadas seguido da grade com os oito ramos de seguro: auto, moto, caminhão, residencial, condomínio, empresarial, vida e diversos
- Seção "Como funciona" com uma linha do tempo de três passos que se preenche ao rolar a página
- Seção "Por que a Lovatto" com os motivos para escolher a corretora
- Banner do plantão de sinistro
- Seção de contato com o mapa, os canais de contato e um formulário de cotação que abre o WhatsApp com a mensagem pronta
- Rodapé com links, redes sociais e informações legais
- Rolagem suave e animações que respeitam a preferência de movimento reduzido do sistema
- Versão em inglês em [`/en`](https://lovatto.plovatto.dev/en/), escolhida só pela URL (sem detecção de idioma, redirecionamento nem seletor), ligada à página em português por `hreflang`; os e-mails de cotação e as mensagens de WhatsApp para a corretora continuam em português e informam o idioma do site

## Tecnologias

| Área      | Ferramentas                                                                                    |
| :-------- | :--------------------------------------------------------------------------------------------- |
| Framework | [Astro](https://astro.build/) com ilhas [React](https://react.dev/)                            |
| Linguagem | [TypeScript](https://www.typescriptlang.org/)                                                  |
| Estilo    | [Tailwind CSS](https://tailwindcss.com/)                                                       |
| Animação  | [Motion](https://motion.dev/) e [Lenis](https://lenis.darkroom.engineering/)                   |
| Fontes    | Plus Jakarta Sans e Instrument Serif via [Fontsource](https://fontsource.org/)                 |
| Testes    | [Vitest](https://vitest.dev/) e [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) |
| Qualidade | [ESLint](https://eslint.org/) e [Prettier](https://prettier.io/)                               |

## Qualidade e segurança

- Todo pull request roda formatação, lint, checagem de tipos, testes e build no [workflow de CI](.github/workflows/ci.yml)
- O [Lighthouse CI](.github/workflows/lighthouse.yml) audita desempenho, acessibilidade, boas práticas e SEO em todo pull request
- O título do pull request é validado contra a convenção de commits
- O Dependabot atualiza dependências e actions, e as actions ficam fixadas por SHA do commit
- O [OpenSSF Scorecard](https://scorecard.dev/viewer/?uri=github.com/Plovatto/LovattoCorretora) acompanha a segurança da cadeia de suprimentos

## Como executar

Requer [Node.js](https://nodejs.org/) 24 (veja o [`.nvmrc`](.nvmrc)) e npm.

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/Plovatto/LovattoCorretora.git
   cd LovattoCorretora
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

O formulário de cotação envia um e-mail por meio de um web app do Google Apps Script, que roda na conta Google da corretora (sem servidor e sem senha de app). Depois de enviar, a pessoa também pode continuar pelo WhatsApp. Se o script não estiver configurado ou falhar, o formulário mantém os dados e oferece o envio pelo WhatsApp.

1. Acesse [script.google.com](https://script.google.com) e crie um novo projeto.
2. Cole nele o conteúdo de [`apps-script/quote-mail.gs`](apps-script/quote-mail.gs).
3. Em **Configurações do projeto > Propriedades do script**, adicione `RECIPIENT_EMAIL` com o endereço que recebe as cotações.
4. Clique em **Implantar > Nova implantação**, escolha **App da Web**, defina **Executar como: Eu** e **Quem pode acessar: Qualquer pessoa**, implante e autorize o script.
5. Copie a URL do app da Web (termina em `/exec`).
6. No desenvolvimento local, copie [`.env.example`](.env.example) para `.env` e defina `PUBLIC_QUOTE_ENDPOINT` com essa URL.
7. No deploy, crie uma variável de repositório do GitHub chamada `PUBLIC_QUOTE_ENDPOINT` (**Settings > Secrets and variables > Actions > Variables**) com a mesma URL.

Depois de editar o script, crie uma nova versão da implantação (**Implantar > Gerenciar implantações > Editar > Nova versão**) para que a URL `/exec` rode o código novo. Abrir a URL no navegador retorna `{"ok":true}` como teste de saúde.

Contas Google pessoais podem enviar cerca de 100 destinatários de e-mail por dia com o `MailApp` (1.500 no Google Workspace), segundo a página de [cotas do Apps Script](https://developers.google.com/apps-script/guides/services/quotas). Confira nessa página os limites atuais.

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

Leia o [guia de contribuição](CONTRIBUTING.md).

## Segurança

Reporte vulnerabilidades como descrito na [política de segurança](SECURITY.md).

## Histórico de versões

As mudanças estão no [changelog](CHANGELOG.md).

## Autoria

Feito por [@Plovatto](https://github.com/Plovatto).

## Licença

Distribuído sob a [licença MIT](LICENSE).
