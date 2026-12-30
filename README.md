<p align="center">
  <img src="public/assets/img/FM-monogram.svg" alt="Monograma FM - Felipe Melo Gomes" width="120" height="120">
</p>

<h1 align="center">Felipe Melo Gomes - Portfólio</h1>

<p align="center">
  <strong>Desenvolvedor Full-Stack</strong> · React, Next.js, TypeScript, PHP, Laravel
</p>

<p align="center">
  <a href="https://fm-portfolio-six.vercel.app/#home" target="_blank">
    <img src="https://img.shields.io/badge/Live-fm--portfolio--six.vercel.app-1f4bff?style=flat-square" alt="Site ao vivo">
  </a>
  <a href="https://github.com/FelipeMeloGomes" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-FelipeMeloGomes-181717?style=flat-square&logo=github" alt="GitHub">
  </a>
  <a href="https://www.linkedin.com/in/felipemelog/" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-felipemelog-0A66C2?style=flat-square&logo=linkedin" alt="LinkedIn">
  </a>
  <a href="https://wa.me/5564992600637?text=Ol%C3%A1%2C%20Felipe%20Melo%20Gomes!%20Vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar." target="_blank">
    <img src="https://img.shields.io/badge/WhatsApp-(64)%2099260--0637-25D366?style=flat-square&logo=whatsapp&logoColor=white" alt="WhatsApp">
  </a>
  <a href="mailto:felipemelogomes36@gmail.com">
    <img src="https://img.shields.io/badge/Email-felipemelogomes36@gmail.com-EA4335?style=flat-square&logo=gmail" alt="E-mail">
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
- **Acessível** - HTML semântico, rótulos ARIA (incluindo links de código com nome do projeto), skip link, foco visível, foco controlado no menu mobile e suporte a `prefers-reduced-motion`
- **Contato direto** - botão “Falar comigo” no header e na seção de contato abre o WhatsApp (`5564992600637`) com mensagem pronta em PT/EN
- **SEO** - JSON-LD (Person), Open Graph, Twitter Card, metadados por idioma e estrutura semântica
- **Build otimizado** - vendor chunks separados (React, Motion, Radix e ícones) para reduzir o bundle inicial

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
| **Header** | Navegação por seção com destaque ativo no scroll, link “Contato”, botão “Falar comigo” (WhatsApp) e alternância de tema |
| **Hero** | Apresentação, cargo, CTA “Ver projetos”, ícones de GitHub/LinkedIn e download do currículo |
| **Tecnologias** | Marquee contínuo de tecnologias com controle de pausar/retomar |
| **Projetos** | Produtos em produção com links (FM Blog, FM Shop, FM Optimize) |
| **Sobre** | Retrato, resumo e fatos (formação, leitura e foco) |
| **Carreira** | Timeline com linha de progresso na rolagem, experiências e formação |
| **Certificações** | Carrossel de certificados (Embla) com modal (Radix Dialog): navegação por setas, arraste e teclado, contador e pré-carga das imagens vizinhas |
| **Contato** | WhatsApp (mensagem padrão), GitHub e e-mail (links diretos) |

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
  Feito com carinho por <a href="https://github.com/FelipeMeloGomes">Felipe Melo Gomes</a>
</p>
