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
- **Animações suaves** - Motion (background do hero, nome digitando, scroll suave) com respeito a `prefers-reduced-motion`
- **Responsivo** - layout mobile-first
- **Acessível** - HTML semântico, rótulos ARIA, skip link, foco visível
- **SEO** - JSON-LD (Person), metadados e estrutura semântica

### Seções

| Seção | Descrição |
|-------|-----------|
| **Hero** | Apresentação, cargo, CTAs, links sociais e download do currículo |
| **Projetos** | Produtos em produção com links (FM Blog, FM Shop, FM Optimize) |
| **Sobre + Stack** | Resumo, fatos (formação, leitura, foco) e tecnologias por categoria |
| **Carreira** | Timeline com experiências e formação |
| **Certificações** | Certificados com pré-visualização ao passar o mouse/foco |
| **Contato** | GitHub, LinkedIn e e-mail (links diretos) |

### Stack técnica

| Categoria | Ferramentas |
|-----------|-------------|
| **Frontend** | React, TypeScript, Vite |
| **UI** | shadcn/ui, Radix UI, Tailwind CSS, Lucide Icons |
| **Animação** | Motion |
| **Fonte** | Inter, IBM Plex Mono (Google Fonts) |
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
│   ├── hooks/                  # hooks (tema, reveal, scroll suave)
│   ├── lib/                    # utilitários
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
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
```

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
