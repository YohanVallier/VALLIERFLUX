<a id="top"></a>

<div align="center">

# 🌌 VALLIER.FLUX

### Personal site for full-stack work · Site pessoal de trabalho full stack

<p>
  <a href="#english"><kbd>🇺🇸 English Version</kbd></a>
  &nbsp;&nbsp;
  <a href="#portugues"><kbd>🇧🇷 Versão em Português</kbd></a>
</p>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3200&pause=1000&color=A855F7&center=true&vCenter=true&width=760&lines=React+%2B+TypeScript+com+build+est%C3%A1tico;Conte%C3%BAdo+em+arquivos+de+conte%C3%BAdo%2C+sem+CMS;Formul%C3%A1rio+de+contato+opcional;Publicado+no+GitHub+Pages" alt="Project Typing Banner" />

<p>
  <kbd>🌐 Site publicado</kbd>&nbsp;<kbd>⚛️ React + TypeScript</kbd>&nbsp;<kbd>⚡ Vite</kbd>&nbsp;<kbd>📄 Sem licença definida</kbd>
</p>

<p>
  <img src="https://skillicons.dev/icons?i=react,ts,vite,html,css,githubactions,git&theme=dark" alt="Tech Stack" />
</p>

</div>

---

<a id="english"></a>

## 🇺🇸 English Documentation

> **A fast static site whose content is real code, not a CMS.**

VALLIER.FLUX is a personal portfolio site built with React and TypeScript on Vite. It presents a short professional profile, projects and a contact form. The build prerenders the HTML, content lives in typed TypeScript files, and the contact form only sends when an endpoint is configured. It is published on GitHub Pages.

> [!NOTE]
> A **demonstrable project in development**, without client work or commercial metric behind it.

<p align="center">
  <kbd><a href="#en-overview">🎯 Overview</a></kbd>
  <kbd><a href="#en-features">✨ Features</a></kbd>
  <kbd><a href="#en-architecture">🏗️ Architecture</a></kbd>
  <kbd><a href="#en-install">🚀 Install</a></kbd>
  <kbd><a href="#en-usage">💻 Usage</a></kbd>
  <kbd><a href="#en-security">🛡️ Limits</a></kbd>
  <kbd><a href="#en-license">📄 License</a></kbd>
</p>

<a id="en-overview"></a>
### 🎯 Overview

<table>
<tr>
<td width="50%" valign="top">
<h4>Problem</h4>
<ul>
<li>A portfolio needs to load fast and be easy to edit.</li>
<li>Templates and CMSs add cost and lock-in for a small site.</li>
<li>Contact forms often collect data without a clear destination.</li>
</ul>
</td>
<td width="50%" valign="top">
<h4>Who it is for</h4>
<ul>
<li>Developers who want a static site with typed content.</li>
<li>Anyone who prefers editing TypeScript files over a dashboard.</li>
<li>People looking at a small, tested React + Vite setup.</li>
</ul>
</td>
</tr>
</table>

<a id="en-key-features"></a>
### ✨ Key Features

<table>
<tr>
<td width="50%" valign="top">
<h4>Site</h4>
<ul>
<li>Dark visual with CSS Modules and design tokens in <code>src/styles/tokens.css</code>.</li>
<li>Content in typed files under <code>src/content/</code> — no CMS.</li>
<li>Sections for profile, experience, skills, services, projects and contact.</li>
<li>Static HTML prerendered from <code>src/entry-server.ts</code>.</li>
</ul>
</td>
<td width="50%" valign="top">
<h4>Contact & quality</h4>
<ul>
<li>Form sends only when <code>VITE_CONTACT_ENDPOINT</code> is set; otherwise direct links remain.</li>
<li>Client-side validation for name, e-mail and message.</li>
<li>Vitest unit tests, Playwright end-to-end tests, axe accessibility and Lighthouse.</li>
<li>GitHub Pages deploy from <code>main</code> with base path <code>/VALLIERFLUX/</code>.</li>
</ul>
</td>
</tr>
</table>

<a id="en-technology-stack"></a>
### 🧰 Technology Stack

| Layer | Technology |
| --- | --- |
| UI | React 19, TypeScript |
| Build | Vite |
| Icons | lucide-react |
| Styles | CSS Modules, design tokens |
| Tests | Vitest, Playwright, axe, Lighthouse CI |
| Deploy | GitHub Pages, optional Netlify |

<a id="en-architecture-flows"></a>
### 🏗️ Architecture & Flows

```mermaid
flowchart LR
    C[src/content/*.ts] --> P[Components]
    P --> A[App.tsx]
    A --> B[Vite build<br/>client + SSR]
    B --> S[scripts/prerender.ts]
    S --> H[dist/index.html]
    H --> G[GitHub Pages]
    F[Contact form] -. VITE_CONTACT_ENDPOINT .-> E[External endpoint]
```

```mermaid
flowchart TD
    Env{VITE_CONTACT_ENDPOINT set?}
    Env -->|no| Links[Button disabled<br/>direct e-mail and social links]
    Env -->|yes| Send[Validate fields] --> Post[POST to endpoint]
    Post --> Ok[Success message]
    Post --> Fail[Error message]
```

<a id="en-prerequisites-installation-configuration"></a>
### 🚀 Prerequisites, Installation & Configuration

<details>
<summary><strong>Requirements</strong></summary>

- Node.js `22.14.0` (`.nvmrc`, range `>=22.14.0 <23`)
- npm `10.9.2` (range `>=10.9.2 <11`)
</details>

<details>
<summary><strong>Installation</strong></summary>

```bash
git clone https://github.com/YohanVallier/VALLIERFLUX.git
cd VALLIERFLUX
npm install
cp .env.example .env.local
npm run dev
```

Development server: `http://127.0.0.1:5173`. On PowerShell, use `Copy-Item .env.example .env.local`. Do not commit `.env.local`.
</details>

<details>
<summary><strong>Environment variables</strong></summary>

| Variable | Effect |
| --- | --- |
| `VITE_BASE_PATH` | Base path; the Pages workflow uses `/VALLIERFLUX/` |
| `VITE_SITE_URL` | Public HTTPS URL; when empty the build is `noindex` and no sitemap is generated |
| `VITE_CONTACT_ENDPOINT` | Formspree endpoint (`https://formspree.io/f/{id}`); empty disables sending |

Every `VITE_` variable ends up in public JavaScript — never put secrets there.
</details>

<a id="en-usage-commands-examples"></a>
### 💻 Usage, Commands & Examples

<details>
<summary><strong>Build and preview</strong></summary>

```bash
npm run build
npm run preview
```

Preview runs at `http://127.0.0.1:4173`.
</details>

<details>
<summary><strong>Scripts and where to edit</strong></summary>

| Command | Purpose |
| --- | --- |
| `npm run lint` | ESLint with zero warnings |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest |
| `npm run test:e2e` | Playwright |
| `npm run test:a11y` | axe accessibility suite |
| `npm run check:content` | Validates content files |

| What to change | File |
| --- | --- |
| Name, slogan, menu, links | `src/content/site.ts` |
| About, experience, education | `src/content/profile.ts` |
| Skills | `src/content/skills.ts` |
| Services | `src/content/services.ts` |
| Projects | `src/content/projects.ts` |
| Colors and spacing | `src/styles/tokens.css` |
</details>

<a id="en-security-limits"></a>
### 🛡️ Security & Limits

<table>
<tr>
<td width="50%" valign="top">
<h4>Security</h4>
<ul>
<li>No backend, database or tracking cookie in the site itself.</li>
<li>Contact data only leaves the page when an endpoint is configured.</li>
<li>Secrets must never use the <code>VITE_</code> prefix.</li>
</ul>
</td>
<td width="50%" valign="top">
<h4>Limitations</h4>
<ul>
<li>Content files and this README may diverge until the copy is reviewed.</li>
<li>The form needs an external endpoint to send messages.</li>
<li>No editorial admin; content is changed in code.</li>
</ul>
</td>
</tr>
</table>

> [!WARNING]
> Demonstrable project in development, without client work or commercial metric behind it.

> [!TIP]
> Read `docs/privacy.md` before connecting the contact form to a real endpoint.

<a id="en-roadmap"></a>
### 🗺️ Roadmap

<table>
<tr>
<td width="33%" valign="top"><h4>Next</h4><ul><li>Review site copy against this README</li></ul></td>
<td width="33%" valign="top"><h4>Later</h4><ul><li>Connect the form to a real endpoint</li><li>Add project screenshots</li></ul></td>
<td width="33%" valign="top"><h4>Open</h4><ul><li>Performance budget in CI</li></ul></td>
</tr>
</table>

<a id="en-license"></a>
### 📄 License

No license file is present in this repository.

<p align="center">
  <a href="https://yohanvallier.github.io/VALLIERFLUX/">🌐 Live site</a> ·
  <a href="mailto:yohanvallier01@gmail.com">✉️ yohanvallier01@gmail.com</a> ·
  <a href="https://www.linkedin.com/in/yohan-vallier-895a342b7">💼 LinkedIn</a>
</p>

<p align="center">[⬆️ Back to top](#top) · [🇧🇷 Ir para a versão em Português](#portugues)</p>

---

<a id="portugues"></a>

## 🇧🇷 Documentação em Português

> **Um site estático rápido, com conteúdo em código de verdade e sem CMS.**

O VALLIER.FLUX é um site pessoal em React e TypeScript com Vite. Ele apresenta um perfil curto, os projetos e um formulário de contato. O build pré-renderiza o HTML, o conteúdo fica em arquivos TypeScript tipados e o formulário só envia quando um endpoint está configurado. O site está publicado no GitHub Pages.

> [!NOTE]
> **Projeto demonstrável em desenvolvimento**, sem trabalho de cliente ou métrica comercial por trás.

<p align="center">
  <kbd><a href="#pt-overview">🎯 Visão Geral</a></kbd>
  <kbd><a href="#pt-features">✨ Funcionalidades</a></kbd>
  <kbd><a href="#pt-architecture">🏗️ Arquitetura</a></kbd>
  <kbd><a href="#pt-install">🚀 Instalação</a></kbd>
  <kbd><a href="#pt-usage">💻 Uso</a></kbd>
  <kbd><a href="#pt-security">🛡️ Limites</a></kbd>
  <kbd><a href="#pt-license">📄 Licença</a></kbd>
</p>

<a id="pt-visão-geral"></a>
### 🎯 Visão Geral

<table>
<tr>
<td width="50%" valign="top">
<h4>Problema</h4>
<ul>
<li>Um portfólio precisa carregar rápido e ser fácil de editar.</li>
<li>Template e CMS trazem custo e amarração para um site pequeno.</li>
<li>Formulário de contato costuma coletar dado sem destino claro.</li>
</ul>
</td>
<td width="50%" valign="top">
<h4>Para quem é</h4>
<ul>
<li>Quem desenvolve e quer um site estático com conteúdo tipado.</li>
<li>Quem prefere editar arquivo TypeScript em vez de painel.</li>
<li>Quem procura um setup React + Vite pequeno e testado.</li>
</ul>
</td>
</tr>
</table>

<a id="pt-principais-funcionalidades"></a>
### ✨ Principais Funcionalidades

<table>
<tr>
<td width="50%" valign="top">
<h4>Site</h4>
<ul>
<li>Visual escuro com CSS Modules e tokens em <code>src/styles/tokens.css</code>.</li>
<li>Conteúdo em arquivo tipado em <code>src/content/</code> — sem CMS.</li>
<li>Seções de perfil, experiência, habilidades, serviços, projetos e contato.</li>
<li>HTML estático pré-renderizado a partir de <code>src/entry-server.ts</code>.</li>
</ul>
</td>
<td width="50%" valign="top">
<h4>Contato e qualidade</h4>
<ul>
<li>O formulário só envia com <code>VITE_CONTACT_ENDPOINT</code> definido; sem isso, ficam os links diretos.</li>
<li>Validação no cliente de nome, e-mail e mensagem.</li>
<li>Testes unitários com Vitest, ponta a ponta com Playwright, acessibilidade com axe e Lighthouse.</li>
<li>Deploy no GitHub Pages a partir da <code>main</code>, com base <code>/VALLIERFLUX/</code>.</li>
</ul>
</td>
</tr>
</table>

<a id="pt-stack-tecnológica"></a>
### 🧰 Stack Tecnológica

| Camada | Tecnologia |
| --- | --- |
| Interface | React 19, TypeScript |
| Build | Vite |
| Ícones | lucide-react |
| Estilo | CSS Modules, tokens de design |
| Testes | Vitest, Playwright, axe, Lighthouse CI |
| Deploy | GitHub Pages, Netlify opcional |

<a id="pt-arquitetura-e-fluxos"></a>
### 🏗️ Arquitetura e Fluxos

```mermaid
flowchart LR
    C[src/content/*.ts] --> P[Componentes]
    P --> A[App.tsx]
    A --> B[Build Vite<br/>cliente + SSR]
    B --> S[scripts/prerender.ts]
    S --> H[dist/index.html]
    H --> G[GitHub Pages]
    F[Formulário de contato] -. VITE_CONTACT_ENDPOINT .-> E[Endpoint externo]
```

```mermaid
flowchart TD
    Env{VITE_CONTACT_ENDPOINT definido?}
    Env -->|não| Links[Botão desligado<br/>links diretos de e-mail e social]
    Env -->|sim| Send[Valida campos] --> Post[POST para o endpoint]
    Post --> Ok[Mensagem de sucesso]
    Post --> Fail[Mensagem de erro]
```

<a id="pt-pré-requisitos-instalação-e-configuração"></a>
### 🚀 Pré-requisitos, Instalação e Configuração

<details>
<summary><strong>Requisitos</strong></summary>

- Node.js `22.14.0` (`.nvmrc`, faixa `>=22.14.0 <23`)
- npm `10.9.2` (faixa `>=10.9.2 <11`)
</details>

<details>
<summary><strong>Instalação</strong></summary>

```bash
git clone https://github.com/YohanVallier/VALLIERFLUX.git
cd VALLIERFLUX
npm install
cp .env.example .env.local
npm run dev
```

Servidor de desenvolvimento: `http://127.0.0.1:5173`. No PowerShell, use `Copy-Item .env.example .env.local`. Não versione o `.env.local`.
</details>

<details>
<summary><strong>Variáveis de ambiente</strong></summary>

| Variável | Efeito |
| --- | --- |
| `VITE_BASE_PATH` | Caminho base; o workflow do Pages usa `/VALLIERFLUX/` |
| `VITE_SITE_URL` | URL pública HTTPS; vazia, o build fica `noindex` e não gera sitemap |
| `VITE_CONTACT_ENDPOINT` | Endpoint Formspree (`https://formspree.io/f/{id}`); vazio desliga o envio |

Toda variável `VITE_` vai para o JavaScript público — nunca coloque segredo ali.
</details>

<a id="pt-uso-comandos-e-exemplos"></a>
### 💻 Uso, Comandos e Exemplos

<details>
<summary><strong>Build e preview</strong></summary>

```bash
npm run build
npm run preview
```

O preview roda em `http://127.0.0.1:4173`.
</details>

<details>
<summary><strong>Scripts e onde editar</strong></summary>

| Comando | Função |
| --- | --- |
| `npm run lint` | ESLint sem aviso |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest |
| `npm run test:e2e` | Playwright |
| `npm run test:a11y` | Suíte de acessibilidade com axe |
| `npm run check:content` | Valida os arquivos de conteúdo |

| O que mudar | Arquivo |
| --- | --- |
| Nome, slogan, menu, links | `src/content/site.ts` |
| Sobre, experiência, formação | `src/content/profile.ts` |
| Habilidades | `src/content/skills.ts` |
| Serviços | `src/content/services.ts` |
| Projetos | `src/content/projects.ts` |
| Cores e espaçamento | `src/styles/tokens.css` |
</details>

<a id="pt-segurança-e-limitações"></a>
### 🛡️ Segurança e Limitações

<table>
<tr>
<td width="50%" valign="top">
<h4>Segurança</h4>
<ul>
<li>Sem backend, banco ou cookie de rastreamento no próprio site.</li>
<li>O dado de contato só sai da página quando há endpoint configurado.</li>
<li>Segredo nunca pode usar o prefixo <code>VITE_</code>.</li>
</ul>
</td>
<td width="50%" valign="top">
<h4>Limitações</h4>
<ul>
<li>Arquivo de conteúdo e este README podem divergir até a revisão do texto.</li>
<li>O formulário precisa de endpoint externo para enviar mensagem.</li>
<li>Sem painel editorial; o conteúdo muda no código.</li>
</ul>
</td>
</tr>
</table>

> [!WARNING]
> Projeto demonstrável em desenvolvimento, sem trabalho de cliente ou métrica comercial por trás.

> [!TIP]
> Leia o `docs/privacy.md` antes de ligar o formulário de contato a um endpoint real.

<a id="pt-roadmap"></a>
### 🗺️ Roadmap

<table>
<tr>
<td width="33%" valign="top"><h4>A seguir</h4><ul><li>Revisar o texto do site contra este README</li></ul></td>
<td width="33%" valign="top"><h4>Depois</h4><ul><li>Ligar o formulário a um endpoint real</li><li>Adicionar captura dos projetos</li></ul></td>
<td width="33%" valign="top"><h4>Aberto</h4><ul><li>Orçamento de desempenho no CI</li></ul></td>
</tr>
</table>

<a id="pt-licença"></a>
### 📄 Licença

Este repositório não tem arquivo de licença.

<p align="center">
  <a href="https://yohanvallier.github.io/VALLIERFLUX/">🌐 Site publicado</a> ·
  <a href="mailto:yohanvallier01@gmail.com">✉️ yohanvallier01@gmail.com</a> ·
  <a href="https://www.linkedin.com/in/yohan-vallier-895a342b7">💼 LinkedIn</a>
</p>

<p align="center">[⬆️ Voltar ao topo](#top) · [🇺🇸 Switch to English](#english)</p>
