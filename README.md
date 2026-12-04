# VALLIER.FLUX

Site pessoal e vitrine do trabalho de desenvolvimento full stack, com foco em automação e dados.

Página estática, em React e TypeScript, com apresentação, projetos, serviços e contato. É o endereço para onde os outros repositórios apontam.

Publicado em **[yohanvallier.github.io/VALLIERFLUX](https://yohanvallier.github.io/VALLIERFLUX/)**

## O que já funciona hoje

- Conteúdo do site em arquivos TypeScript em `src/content/` (textos, habilidades, serviços e projetos), sem CMS e sem banco.
- Visual próprio, escuro, com CSS Modules e tokens em `src/styles/tokens.css`.
- Build que gera HTML estático: o script `scripts/prerender.ts` monta `dist/index.html`.
- Formulário de contato que envia via endpoint configurado; sem endpoint, o botão fica desligado e os links diretos continuam na página.
- Sem backend próprio e sem cookie de rastreamento.
- Qualidade verificada por scripts no `package.json`: Vitest, Playwright, checagem de acessibilidade com axe e Lighthouse.
- Publicação automática no GitHub Pages pelo workflow `.github/workflows/deploy.yml`; `netlify.toml` descreve um deploy alternativo na Netlify.

## Stack

React, TypeScript, Vite, CSS Modules, Vitest, Playwright, axe e GitHub Pages.

## Como rodar

Precisa de Node.js `22.14.0` (`.nvmrc`, faixa `>=22.14.0 <23`) e npm `10.9.2` (faixa `>=10.9.2 <11`).

```bash
git clone https://github.com/YohanVallier/VALLIERFLUX.git
cd VALLIERFLUX
npm install
cp .env.example .env.local
npm run dev
```

O servidor de desenvolvimento sobe em `http://127.0.0.1:5173`. No PowerShell, a cópia do env é `Copy-Item .env.example .env.local`. Não versione `.env.local`.

```bash
npm run build
npm run preview
```

O preview do build fica em `http://127.0.0.1:4173`.

| Variável | Efeito |
| --- | --- |
| `VITE_BASE_PATH` | Caminho base. No GitHub Pages deste repositório o workflow usa `/VALLIERFLUX/`. |
| `VITE_SITE_URL` | URL pública HTTPS. Vazia, o build fica `noindex` e não gera sitemap. |
| `VITE_CONTACT_ENDPOINT` | Endpoint Formspree (`https://formspree.io/f/{id}`). Vazio, o envio fica desligado. |

Toda variável `VITE_` vai para o JavaScript público. Não coloque senha, token ou chave de SMTP nesses nomes.

Outros comandos do `package.json`: `lint`, `typecheck`, `test`, `test:e2e`, `test:a11y`, `check:content`.

### Onde alterar o conteúdo

| O que mudar | Arquivo |
| --- | --- |
| Nome, slogan, menu, links | `src/content/site.ts` |
| Texto sobre mim, experiência, formação | `src/content/profile.ts` |
| Habilidades | `src/content/skills.ts` |
| Serviços | `src/content/services.ts` |
| Projetos | `src/content/projects.ts` |
| Cores e espaçamento | `src/styles/tokens.css` |

## Como isso se aplica ao seu caso

| Se o seu caso é | O que aproveitar |
| --- | --- |
| Página de apresentação rápida, sem CMS pago | Estrutura de conteúdo em TypeScript e build estático |
| Landing page focada em uma oferta | Seção de serviços e formulário de contato |
| Publicar grátis no seu domínio | Workflow de GitHub Pages ou o `netlify.toml` |
| Site com verificação de acessibilidade e performance no pipeline | Scripts de Lighthouse, axe e Playwright já configurados |

## Limites e estado atual

- Projeto demonstrável em desenvolvimento, sem cliente real até o momento.
- Sem métrica de negócio para citar; o site não tem tráfego de campanha nem conversão medida.
- Não tem e-commerce, carrinho, pagamento, login nem área de membro.
- O formulário só envia mensagem com `VITE_CONTACT_ENDPOINT` configurado; sem isso o envio fica desligado por escolha.
- O texto da página é mantido em código; alterar conteúdo exige editar arquivo e republicar.

## Contato

- E-mail: yohanvallier01@gmail.com
- LinkedIn: https://www.linkedin.com/in/yohan-vallier-895a342b7
- Site: https://yohanvallier.github.io/VALLIERFLUX/

O repositório não tem arquivo de licença aberta: o código não é para reuso sem autorização.
