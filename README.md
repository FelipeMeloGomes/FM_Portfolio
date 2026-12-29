<p align="center">
  <img src="public/assets/img/logo.webp" alt="Felipe Melo Gomes" width="120" height="120" style="border-radius: 50%;">
</p>

<h1 align="center">Felipe Melo Gomes - Portfólio</h1>

<p align="center">
  <strong>Desenvolvedor Full-Stack</strong> · React, Next.js, TypeScript, PHP, Laravel
</p>

<p align="center">
  <a href="https://fm-portfolio-six.vercel.app/#home" target="_blank">
    <img src="https://img.shields.io/badge/Live-fm--portfolio--six.vercel.app-1f4bff?style=flat-square" alt="Site ao vivo">
  </a>
  <a href="https://github.com/FelipeMelogomes" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-FelipeMelogomes-181717?style=flat-square&logo=github" alt="GitHub">
  </a>
  <a href="https://www.linkedin.com/in/felipemelog/" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-felipemelog-0A66C2?style=flat-square&logo=linkedin" alt="LinkedIn">
  </a>
  <a href="mailto:felipemelog@gmail.com">
    <img src="https://img.shields.io/badge/Email-felipemelog@gmail.com-EA4335?style=flat-square&logo=gmail" alt="E-mail">
  </a>
</p>

---

## Visão geral

Portfólio pessoal reconstruído com **Vite + React + TypeScript**, usando componentes **shadcn/ui** (Radix + Tailwind CSS) e animações com **Motion**. Visual minimalista, com animações suaves, tema claro/escuro e conteúdo em PT/EN.

### Funcionalidades

- **Stack moderna** - React 19 + Vite + TypeScript, com componentes shadcn/ui
- **Internacionalização** - Português (PT-BR) e Inglês, com rotas `/` e `/en/`
- **Tema claro/escuro** - persistido no `localStorage`, respeita a preferência do sistema
- **Animações suaves** - curvas compartilhadas em CSS, Motion no hero/avatar e revelação ao rolar com IntersectionObserver
- **Responsivo** - layout mobile-first e menu mobile com revelação circular
- **Acessível** - HTML semântico, rótulos ARIA, skip link, foco visível, foco controlado no menu mobile e suporte a `prefers-reduced-motion`
- **SEO** - JSON-LD (Person), metadados e estrutura semântica

### Animações e movimento

- **Curvas e durações**: tokens `--ease-out`, `--ease-in-out` e `--ease-drawer` definidos em `@theme` no `src/index.css`, usados nas transições CSS e no scroll em JavaScript
- **Scroll suave interrompível**: hook `src/hooks/use-smooth-scroll.ts` mantém uma animação por vez, aplica offset do header fixo e cancela com roda do mouse, toque ou teclas de rolagem
- **Menu mobile**: revelação circular a partir do centro do botão hamburger (360 ms para abrir, 250 ms para fechar) e entrada dos links sobreposta com escalonamento comprimido (24 a 124 ms)
- **Feedback de interação**: pressão `scale(0.97)` em 160 ms nos botões e CTAs, hovers com movimento restritos a ponteiros finos (`hover: hover` e `pointer: fine`) e transições explícitas nos cards
- **Voltar ao topo**: aparece ao sair do hero, fica fora da ordem de Tab quando oculto e usa rótulo em PT/EN
- **Reduced motion**: `prefers-reduced-motion: reduce` remove deslocamentos, escalas e o recorte circular, mantendo fades breves de opacidade e scroll instantâneo

### Seções

| Seção | Descrição |
|-------|-----------|
| **Hero** | Apresentação, cargo, CTAs, links sociais e download do currículo |
| **Tecnologias** | Marquee contínuo de tecnologias com controle de pausar/retomar |
| **Projetos** | Produtos em produção com links (FM Blog, FM Shop, FM Optimize) |
| **Sobre** | Retrato, resumo e fatos (formação, leitura e foco) |
| **Carreira** | Timeline com linha de progresso na rolagem, experiências e formação |
| **Certificações** | Carrossel de certificados (Embla) com visualização em modal (Radix Dialog) |
| **Contato** | GitHub, LinkedIn e e-mail (links diretos) |

### Stack técnica

| Categoria | Ferramentas |
|-----------|-------------|
| **Frontend** | React, TypeScript, Vite |
| **UI** | shadcn/ui, Radix UI, Tailwind CSS, Embla Carousel, Lucide Icons, Simple Icons |
| **Animação** | Motion, CSS Transitions, tw-animate-css |
| **Fonte** | IBM Plex Sans, IBM Plex Mono (Google Fonts) |
| **Lint** | oxlint |
| **Deploy** | Vercel |
| **Pacotes** | Bun |

### Estrutura do projeto

```
FM_Portfolio/
├── public/
│   └── assets/                 # imagens, certificados, currículos
├── src/
│   ├── components/             # seções/componentes da página
│   │   └── ui/                 # componentes shadcn/ui
│   ├── content/                # textos PT/EN (pt.ts, en.ts)
│   ├── hooks/                  # hooks (tema, reveal, scroll suave, movimento do avatar)
│   ├── lib/                    # utilitários
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css               # tokens de tema e curvas, estilos globais
├── index.html                  # entrada PT (/)
├── en.html                     # entrada EN (/en/)
├── vite.config.ts
├── vercel.json
└── package.json
```

### Desenvolvimento local

```bash
# instalar dependências
bun install

# rodar em desenvolvimento
bun run dev

# build de produção
bun run build

# preview do build
bun run preview

# lint com oxlint
bun run lint
```

Os mesmos scripts funcionam com `npm run dev`, `npm run build`, `npm run preview` e `npm run lint`.

### Deploy

**Vercel (recomendado)**

1. Importe o repositório na [Vercel](https://vercel.com/new)
2. Configurações:
   - **Framework Preset:** Vite
   - **Build Command:** `bun run build`
   - **Output Directory:** `dist`
3. Deploy

As rotas `/` e `/en/` são mantidas pelo `vercel.json`.

### Licença

MIT — sinta-se à vontade para usar como referência para o seu próprio portfólio.

---

<p align="center">
  Feito com carinho por <a href="https://github.com/FelipeMelogomes">Felipe Melo Gomes</a>
</p>
