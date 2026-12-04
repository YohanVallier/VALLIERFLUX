# VALLIER.FLUX

Site de estudo para mostrar o que eu estou aprendendo.

**Status:** em desenvolvimento.  
**Quem faz:** Yohan Vallier, desenvolvedor full stack iniciante (front-end e back-end). O código foi escrito com o Cursor, o editor que eu uso para estudar.  
**Cliente:** nenhum. Este repositório não é um case e não está à venda.

Site publicado: [yohanvallier.github.io/VALLIERFLUX](https://yohanvallier.github.io/VALLIERFLUX/)

## Para que serve

É uma página estática, em React e TypeScript, com a minha apresentação, os projetos e um formulário de contato. O formulário só envia mensagem se `VITE_CONTACT_ENDPOINT` estiver configurado. Sem isso, os campos aparecem, o botão de envio fica desligado e os links diretos (e-mail, GitHub, LinkedIn) continuam na página.

O texto que aparece no site pode listar mais áreas do que este README. A leitura correta, por enquanto, é a daqui: eu estou aprendendo, e o foco do estudo são duas frentes.

## Posicionamento

Sou desenvolvedor full stack iniciante: estudo front-end (HTML, CSS, JavaScript, TypeScript e React) e back-end (Python, FastAPI e PHP), com APIs e banco de dados. Este site é a minha prática de front-end, e as fábricas no n8n desenham aplicações full stack.

Dentro desse estudo, o foco principal agora tem duas frentes:

1. **Organizar e tratar dados**, principalmente planilhas.
2. **Automatizar essa rotina com Python.**

VALLIER.FLUX é a vitrine desse estudo. Desenvolvimento web, landing page, n8n, monitoramento e terminal ficam como prática ao redor. Eu não me apresento nas sete áreas ao mesmo tempo, e não coloquei preço: ainda não existe oferta, e esta reorganização não consultou tabela de mercado.

## O que já está no código

- Conteúdo do site em arquivos TypeScript em `src/content/` (textos, habilidades, serviços e projetos). Não há CMS.
- Visual próprio, escuro, com CSS Modules e tokens em `src/styles/tokens.css`.
- Build que gera HTML estático. O script `scripts/prerender.ts` monta `dist/index.html`.
- Sem backend próprio, sem banco e sem cookie de rastreamento.
- Scripts de teste no `package.json`: Vitest, Playwright, checagem de acessibilidade com axe e Lighthouse. Eles fazem parte do estudo. Eu não presto serviço de auditoria.

## O que ainda falta

- Revisar os textos de `src/content/` para ficarem iguais a este README. Hoje a página pode soar mais ampla do que o meu nível.
- Ligar o formulário só quando eu tiver um endpoint de verdade e tiver lido `docs/privacy.md`.
- Conseguir explicar e alterar o site sem depender do Cursor o tempo todo. Isso ainda é meta de estudo, não uma habilidade que eu esteja vendendo.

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

Outros comandos úteis estão no `package.json`: `lint`, `typecheck`, `test`, `test:e2e`, `test:a11y`, `check:content`. O workflow `.github/workflows/deploy.yml` publica a branch `main` no GitHub Pages. O `netlify.toml` descreve um deploy alternativo na Netlify.

## Onde alterar o conteúdo

| O que mudar | Arquivo |
| --- | --- |
| Nome, slogan, menu, links | `src/content/site.ts` |
| Texto sobre mim, experiência, formação | `src/content/profile.ts` |
| Habilidades | `src/content/skills.ts` |
| Serviços | `src/content/services.ts` |
| Projetos | `src/content/projects.ts` |
| Cores e espaçamento | `src/styles/tokens.css` |

## Mapa do meu estudo

| Repositório | Função agora |
| --- | --- |
| [AutomatedDataPipeline](https://github.com/YohanVallier/AutomatedDataPipeline) | Frente principal: juntar planilhas de vendas e estoque em um Excel |
| [DataForge](https://github.com/YohanVallier/DataForge) | Frente principal: praticar limpeza, ETL e um modelo simples |
| [BeaconOps](https://github.com/YohanVallier/BeaconOps) | Exploração: verificar se uma API responde |
| [Fábrica n8n de dados](https://github.com/YohanVallier/n8n-multi-agent-software-factory-data-science) | Exploração: desenho de um fluxo n8n. O JSON publicado não executa |
| [Fábrica n8n full stack](https://github.com/YohanVallier/n8n-multi-agent-fullstack-factory) | Exploração fora do foco. O JSON publicado não executa |
| [VALLIERFLUX](https://github.com/YohanVallier/VALLIERFLUX) | Este site |
| [freelance_hunter](https://github.com/YohanVallier/freelance_hunter) | Ferramenta pessoal: guardar só o que eu declarar |
| [linux-terminal-vim-setup](https://github.com/YohanVallier/linux-terminal-vim-setup) | Ambiente de terminal para estudar no Ubuntu |

## English summary

Learning portfolio site by Yohan Vallier, a beginner building with Cursor. The project is in progress and has no client work behind it. The study focus is spreadsheet cleanup and small Python automation. The live page may still mention a wider set of interests; this README is the current, narrower description. Setup commands are in the Portuguese sections above.
