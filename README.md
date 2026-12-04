<a id="top"></a>
<div align="center">

# 🌌 VALLIER.FLUX
### Portfolio Site · Site portfólio

<p>
  <a href="#english"><kbd>🇺🇸 English Version</kbd></a>
  &nbsp;&nbsp;
  <a href="#portugues"><kbd>🇧🇷 Versão em Português</kbd></a>
</p>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3200&pause=1000&color=A855F7&center=true&vCenter=true&width=760&lines=Portfolio+for+full-stack+work;Content-driven+and+static;Fast+accessible+and+focused;Built+for+real+contact+flows" alt="Project Typing Banner" />

<p>
  <kbd>⚡ Static React App</kbd>&nbsp;
  <kbd>⚛️ React + TypeScript</kbd>&nbsp;
  <kbd>🧪 Vitest + Playwright</kbd>&nbsp;
  <kbd>📄 Sem licença aberta</kbd>
</p>

<p>
  <img src="https://skillicons.dev/icons?i=react,ts,vite,css,html,nodejs,git,github&theme=dark" alt="Tech Stack" />
</p>

</div>

---

<a id="english"></a>
## 🇺🇸 English Documentation

> **A content-first portfolio that stays static, fast, and easy to maintain.**

`VALLIER.FLUX` is a personal portfolio site built with React and TypeScript. The content lives in `src/content/`, the styling is handled with CSS Modules and design tokens, and the build prerenders a static HTML output for simple hosting and predictable rendering.

<p align="center">
  <a href="#en-overview">Overview</a> ·
  <a href="#en-features">Features</a> ·
  <a href="#en-previews">Previews</a> ·
  <a href="#en-stack">Stack</a> ·
  <a href="#en-architecture">Architecture</a> ·
  <a href="#en-setup">Setup</a> ·
  <a href="#en-usage">Usage</a> ·
  <a href="#en-testing">Testing</a> ·
  <a href="#en-security">Security</a> ·
  <a href="#en-license">License</a>
</p>

<a id="en-overview"></a>
### 🎯 Overview

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>What it solves</h4>
      <ul>
        <li>Shows a personal portfolio without a CMS or backend.</li>
        <li>Keeps content close to the codebase in typed source files.</li>
        <li>Prerenders the public page to static HTML for simple deployment.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h4>Who it's for</h4>
      <ul>
        <li>Developers who need a clean personal landing page.</li>
        <li>People who want portfolio content that is easy to review in git.</li>
        <li>Anyone who prefers static hosting over a full CMS stack.</li>
      </ul>
    </td>
  </tr>
</table>

<a id="en-features"></a>
### ✨ Key Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>Core behavior</h4>
      <ul>
        <li>Content is stored in `src/content/` for site, profile, skills, services, and projects.</li>
        <li>CSS Modules and `src/styles/tokens.css` keep the visual system consistent.</li>
        <li>`scripts/prerender.ts` generates the static `dist/index.html` output.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h4>Operational details</h4>
      <ul>
        <li>The contact form uses a configurable public endpoint.</li>
        <li>Without `VITE_CONTACT_ENDPOINT`, contact submission stays disabled by design.</li>
        <li>The repository includes local quality checks for unit, e2e, accessibility, and content validation.</li>
      </ul>
    </td>
  </tr>
</table>

<a id="en-previews"></a>
### 🖼️ Visual Previews

<details>
<summary><strong>Open the available screenshots</strong></summary>

<p align="center">
  <img src="docs/screenshots/hero-preview.jpg" alt="Hero preview" width="100%" />
</p>

<p align="center">
  <img src="docs/screenshots/habilidades-preview.png" alt="Skills preview" width="100%" />
</p>

</details>

<a id="en-stack"></a>
### 🧰 Technology Stack

| Area | What is used |
| --- | --- |
| Runtime | Node.js and npm |
| Frontend | React, TypeScript, Vite |
| Styling | CSS Modules, design tokens |
| Quality | Vitest, Playwright, axe, Lighthouse, content checks |
| Delivery | Static prerendered HTML |

<a id="en-architecture"></a>
### 🏗️ Architecture & Flows

```mermaid
flowchart LR
  A[src/content/*\nsite, profile, skills, services, projects] --> B[React components\nand hooks]
  B --> C[Styling\nCSS Modules + tokens]
  C --> D[scripts/prerender.ts\nStatic build step]
  D --> E[dist/index.html\nand static assets]
  B --> F[Contact form\npublic endpoint]
  G[Tests and checks\nVitest, Playwright, axe, Lighthouse] --> D
```

<a id="en-setup"></a>
### 🚀 Prerequisites, Installation & Configuration

> [!IMPORTANT]
> All `VITE_` variables are public and can end up in the bundle or HTML. Never place secrets, private tokens, or SMTP credentials in them.

> [!NOTE]
> The repository tree I inspected includes committed CI and deployment workflows under `.github/workflows/`. Hosting and publication still depend on the target environment.

<details>
<summary><strong>Local setup</strong></summary>

```bash
git clone https://github.com/YohanVallier/VALLIERFLUX.git
cd VALLIERFLUX
npm install
cp .env.example .env.local
npm run dev
```

The development server runs at `http://127.0.0.1:5173`.

</details>

<details>
<summary><strong>Environment variables</strong></summary>

| Variable | Purpose |
| --- | --- |
| `VITE_BASE_PATH` | Base path for the app. Use `/VALLIERFLUX/` for project pages on GitHub Pages. |
| `VITE_SITE_URL` | Public HTTPS URL. When empty, the build stays `noindex` and does not emit a production sitemap. |
| `VITE_CONTACT_ENDPOINT` | Optional Formspree-style public endpoint. When empty, contact submission remains off. |

</details>

<a id="en-usage"></a>
### 💻 Usage, Commands & Examples

```bash
npm run build
npm run preview
```

Common scripts available in `package.json` include `dev`, `build`, `preview`, `lint`, `typecheck`, `test`, `test:e2e`, `test:a11y`, `check:content`, `verify:projects`, `audit:lighthouse`, `format`, and `format:check`.

<details>
<summary><strong>Files you will usually edit</strong></summary>

| What changes | File |
| --- | --- |
| Site name, navigation, and links | `src/content/site.ts` |
| Profile, summary, and background | `src/content/profile.ts` |
| Skills | `src/content/skills.ts` |
| Services | `src/content/services.ts` |
| Projects | `src/content/projects.ts` |
| Colors and spacing | `src/styles/tokens.css` |

</details>

<a id="en-testing"></a>
### 🧪 Testing & Quality

The project ships with automated checks already wired into the repository.

```bash
npm run test
npm run test:e2e
npm run test:a11y
npm run check:content
npm run verify:projects
npm run audit:lighthouse
```

`Vitest` covers component logic, `Playwright` exercises end-to-end flows, `axe` checks accessibility, and the Lighthouse audit validates the published page locally.

<a id="en-security"></a>
### 🛡️ Security & Limitations

> [!WARNING]
> This site is intentionally backend-free. Contact delivery only works when a public endpoint is configured, and the app does not include a server-side secret store.

- The repository does not declare an open-source license.
- The page content is code-managed, so updating copy requires a source change and a new build.
- The site does not ship cookie tracking by default and does not include a backend of its own.

<a id="en-license"></a>
### 📄 License

No open license is declared in this repository. Treat the code as non-reusable unless the owner grants permission.

[⬆️ Back to top](#top) · [🇧🇷 Ir para a versão em Português](#portugues)

---

<a id="portugues"></a>
## 🇧🇷 Documentação em Português

> **Um portfólio orientado a conteúdo, estático, rápido e fácil de manter.**

`VALLIER.FLUX` é um site de portfólio pessoal feito com React e TypeScript. O conteúdo fica em `src/content/`, o visual usa CSS Modules e tokens de design, e o build gera HTML estático para hospedar com simplicidade e renderização previsível.

<p align="center">
  <a href="#pt-visao-geral">Visão Geral</a> ·
  <a href="#pt-funcionalidades">Funcionalidades</a> ·
  <a href="#pt-previas">Prévia Visual</a> ·
  <a href="#pt-stack">Stack</a> ·
  <a href="#pt-arquitetura">Arquitetura</a> ·
  <a href="#pt-configuracao">Pré-requisitos e Configuração</a> ·
  <a href="#pt-uso">Uso</a> ·
  <a href="#pt-testes">Testes</a> ·
  <a href="#pt-seguranca">Segurança</a> ·
  <a href="#pt-licenca">Licença</a>
</p>

<a id="pt-visao-geral"></a>
### 🎯 Visão Geral

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>O que resolve</h4>
      <ul>
        <li>Mostra um portfólio pessoal sem CMS e sem backend.</li>
        <li>Deixa o conteúdo próximo do código, em arquivos tipados.</li>
        <li>Pré-renderiza a página pública em HTML estático para facilitar o deploy.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h4>Para quem é</h4>
      <ul>
        <li>Desenvolvedores que precisam de uma landing page pessoal limpa.</li>
        <li>Pessoas que preferem revisar o conteúdo do portfólio em git.</li>
        <li>Quem quer hospedagem estática em vez de uma pilha completa de CMS.</li>
      </ul>
    </td>
  </tr>
</table>

<a id="pt-funcionalidades"></a>
### ✨ Principais Funcionalidades

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>Comportamento central</h4>
      <ul>
        <li>O conteúdo fica em `src/content/` para site, perfil, habilidades, serviços e projetos.</li>
        <li>CSS Modules e `src/styles/tokens.css` mantêm o sistema visual consistente.</li>
        <li>`scripts/prerender.ts` gera a saída estática em `dist/index.html`.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h4>Detalhes operacionais</h4>
      <ul>
        <li>O formulário de contato usa um endpoint público configurável.</li>
        <li>Sem `VITE_CONTACT_ENDPOINT`, o envio fica desativado por padrão.</li>
        <li>O repositório inclui verificações locais de unidade, e2e, acessibilidade e conteúdo.</li>
      </ul>
    </td>
  </tr>
</table>

<a id="pt-previas"></a>
### 🖼️ Prévia Visual

<details>
<summary><strong>Abrir as capturas disponíveis</strong></summary>

<p align="center">
  <img src="docs/screenshots/hero-preview.jpg" alt="Prévia do hero" width="100%" />
</p>

<p align="center">
  <img src="docs/screenshots/habilidades-preview.png" alt="Prévia das habilidades" width="100%" />
</p>

</details>

<a id="pt-stack"></a>
### 🧰 Stack Tecnológica

| Área | O que é usado |
| --- | --- |
| Runtime | Node.js e npm |
| Frontend | React, TypeScript, Vite |
| Estilo | CSS Modules, tokens de design |
| Qualidade | Vitest, Playwright, axe, Lighthouse, checks de conteúdo |
| Entrega | HTML estático pré-renderizado |

<a id="pt-arquitetura"></a>
### 🏗️ Arquitetura e Fluxos

```mermaid
flowchart LR
  A[src/content/*\nsite, perfil, habilidades, servicos, projetos] --> B[Componentes React\ne hooks]
  B --> C[Estilo\nCSS Modules + tokens]
  C --> D[scripts/prerender.ts\nEtapa de build estática]
  D --> E[dist/index.html\ne ativos estáticos]
  B --> F[Formulario de contato\nendpoint publico]
  G[Testes e verificacoes\nVitest, Playwright, axe, Lighthouse] --> D
```

<a id="pt-configuracao"></a>
### 🚀 Pré-requisitos, Instalação & Configuração

> [!IMPORTANT]
> Todas as variáveis `VITE_` são públicas e podem ir parar no bundle ou no HTML. Nunca coloque segredos, tokens privados ou credenciais SMTP nelas.

> [!NOTE]
> A árvore do repositório que eu inspecionei inclui workflows commitados de CI e deploy em `.github/workflows/`. Hospedagem e publicação continuam dependentes do ambiente de destino.

<details>
<summary><strong>Configuração local</strong></summary>

```bash
git clone https://github.com/YohanVallier/VALLIERFLUX.git
cd VALLIERFLUX
npm install
cp .env.example .env.local
npm run dev
```

O servidor de desenvolvimento roda em `http://127.0.0.1:5173`.

</details>

<details>
<summary><strong>Variáveis de ambiente</strong></summary>

| Variável | Finalidade |
| --- | --- |
| `VITE_BASE_PATH` | Base da aplicação. Use `/VALLIERFLUX/` para GitHub Pages em repositório de projeto. |
| `VITE_SITE_URL` | URL pública HTTPS. Quando vazia, o build fica `noindex` e não gera sitemap de produção. |
| `VITE_CONTACT_ENDPOINT` | Endpoint público opcional no estilo Formspree. Quando vazio, o envio fica desligado. |

</details>

<a id="pt-uso"></a>
### 💻 Uso, Comandos & Exemplos

```bash
npm run build
npm run preview
```

Os scripts mais importantes em `package.json` incluem `dev`, `build`, `preview`, `lint`, `typecheck`, `test`, `test:e2e`, `test:a11y`, `check:content`, `verify:projects`, `audit:lighthouse`, `format` e `format:check`.

<details>
<summary><strong>Arquivos que você costuma editar</strong></summary>

| O que muda | Arquivo |
| --- | --- |
| Nome do site, navegação e links | `src/content/site.ts` |
| Perfil, resumo e trajetória | `src/content/profile.ts` |
| Habilidades | `src/content/skills.ts` |
| Serviços | `src/content/services.ts` |
| Projetos | `src/content/projects.ts` |
| Cores e espaçamento | `src/styles/tokens.css` |

</details>

<a id="pt-testes"></a>
### 🧪 Testes e Qualidade

O projeto já traz verificações automáticas conectadas ao repositório.

```bash
npm run test
npm run test:e2e
npm run test:a11y
npm run check:content
npm run verify:projects
npm run audit:lighthouse
```

`Vitest` cobre a lógica dos componentes, `Playwright` exercita o fluxo fim a fim, `axe` verifica acessibilidade e o Lighthouse valida a página publicada localmente.

<a id="pt-seguranca"></a>
### 🛡️ Segurança & Limitações

> [!WARNING]
> Este site é intencionalmente sem backend. O envio de contato só funciona quando um endpoint público está configurado, e o app não inclui um cofre de segredos no servidor.

- O repositório não declara uma licença open source.
- O conteúdo da página é gerenciado por código; atualizar o texto exige mudança na fonte e novo build.
- O site não inclui rastreamento por cookie por padrão e não tem backend próprio.

<a id="pt-licenca"></a>
### 📄 Licença

Nenhuma licença aberta está declarada neste repositório. Trate o código como não reutilizável sem autorização do proprietário.

[⬆️ Voltar ao topo](#top) · [🇺🇸 Switch to English](#english)
