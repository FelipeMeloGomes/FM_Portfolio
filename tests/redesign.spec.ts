import { expect, test } from "@playwright/test";

test.describe("Redesign foundation", () => {
  test("aplica os tokens do redesign", async ({ page }) => {
    await page.goto("/pt");
    const tokens = await page.evaluate(() => {
      const s = getComputedStyle(document.documentElement);
      return {
        paper: s.getPropertyValue("--pf-paper").trim(),
        blue: s.getPropertyValue("--pf-blue").trim(),
        background: s.getPropertyValue("--background").trim(),
      };
    });
    expect(tokens.paper).toBe("#f6f7f9");
    expect(tokens.blue).toBe("#1f4bff");
    expect(tokens.background).toBe("220 20% 97.1%");
  });
});

test.describe("Header and footer", () => {
  test("navbar tem os destinos do redesign", async ({ page }) => {
    await page.goto("/pt");
    for (const href of [
      "#home",
      "#projects",
      "#about",
      "#skills",
      "#carreira",
      "#certifications",
      "#books",
      "#contact",
    ]) {
      await expect(
        page.locator(`header nav a[href="${href}"]`).first()
      ).toBeAttached();
    }
  });

  test("menu movel abre, fecha e fecha com Escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/pt");
    const menu = page.locator(".menu-btn");
    await expect(menu).toBeVisible();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".mobile-nav")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
  });

  test("so um link da navbar fica ativo", async ({ page }) => {
    await page.goto("/pt");
    await expect(page.locator("nav a[aria-current='true']")).toHaveCount(1);
  });

  test("rodape mostra o nome completo", async ({ page }) => {
    await page.goto("/pt");
    await expect(page.locator("footer.site-footer")).toContainText(
      "Felipe Melo Gomes"
    );
  });
});

test.describe("Hero", () => {
  test("mostra nome completo, papel e curriculo", async ({ page }) => {
    await page.goto("/pt");
    await expect(page.locator("#home h1")).toHaveText("Felipe Melo Gomes");
    await expect(page.locator(".hero__role")).toContainText("Desenvolvedor Full-Stack");
    await expect(
      page.locator("a[href*='FelipeMeloGomesDesenvolvedorFullStack.pdf']")
    ).toBeVisible();
  });

  test("permanece legivel com movimento reduzido", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/pt");
    await expect(page.locator("#home h1")).toBeVisible();
    await expect(page.locator(".hero__role")).toBeVisible();
    const clip = await page
      .locator("#home h1")
      .evaluate((el) => getComputedStyle(el).clipPath);
    expect(clip).toBe("none");
  });
});

test.describe("Projects", () => {
  test("usa linhas editoriais com link de producao", async ({ page }) => {
    await page.goto("/pt");
    const cards = page.locator("#projects [data-testid='project-card']");
    await expect(cards).toHaveCount(2);
    await expect(cards.first()).toHaveAttribute(
      "href",
      "https://fm-blog.vercel.app/"
    );
    await expect(cards.first().locator("img")).toBeVisible();
  });
});

test.describe("About and stack", () => {
  test("sobre contem a stack acessivel por #skills", async ({ page }) => {
    await page.goto("/pt");
    await expect(page.locator("section#about")).toContainText(
      "Código limpo, interfaces calmas"
    );
    const stack = page.locator("#skills");
    await expect(stack).toBeVisible();
    await expect(stack.locator("h3")).toHaveCount(3);
    await expect(stack.locator("li")).toHaveCount(12);
  });
});

test.describe("Career", () => {
  test("lista as quatro etapas reais", async ({ page }) => {
    await page.goto("/pt");
    const items = page.locator("#carreira .career__item");
    await expect(items).toHaveCount(4);
    await expect(items.nth(0)).toContainText("Desenvolvedor Full-Stack Júnior");
    await expect(items.nth(1)).toContainText(
      "Pós-graduação em Desenvolvimento Fullstack"
    );
    await expect(items.nth(3)).toContainText(
      "Tecnólogo em Análise e Desenvolvimento de Sistemas"
    );
  });
});

test.describe("Certifications", () => {
  test("lista 12 itens e atualiza a previa", async ({ page }) => {
    await page.goto("/pt");
    const rows = page.locator("#certifications .cert-row");
    await expect(rows).toHaveCount(12);
    await expect(rows.first()).toContainText("Anthropic Claude 101");
    await expect(rows.first()).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/felipemelog/details/certifications/"
    );
    await rows.nth(1).hover();
    await expect(page.locator(".cert-caption")).toContainText(
      "AWS Cloud Practitioner"
    );
  });

  test("previa de certificado some no mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/pt");
    await expect(page.locator(".cert-preview")).toBeHidden();
  });
});

test.describe("Books", () => {
  test("mantem filtros e mostra cinco capas", async ({ page }) => {
    await page.goto("/pt");
    await expect(page.locator("section#books h2")).toHaveText("Livros");
    await expect(page.locator("[data-testid='book-card']")).toHaveCount(5);
    await expect(
      page.locator("[data-testid='book-filter']").first()
    ).toBeVisible();
    await page
      .locator("[data-testid='book-filter']")
      .filter({ hasText: "Quero ler" })
      .click();
    await expect(page.locator("[data-testid='book-card']")).toHaveCount(2);
  });

  test("estante rola na horizontal no mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/pt");
    const shelf = page.locator("ul.books");
    const state = await shelf.evaluate((el) => ({
      display: getComputedStyle(el).display,
      overflowX: getComputedStyle(el).overflowX,
      scrollable: el.scrollWidth > el.clientWidth,
    }));
    expect(state.display).toBe("flex");
    expect(["auto", "scroll"]).toContain(state.overflowX);
    expect(state.scrollable).toBe(true);
  });
});

test.describe("Contact", () => {
  test("usa email real e links corretos", async ({ page }) => {
    await page.goto("/pt");
    await page.waitForLoadState("networkidle");
    const contact = page.locator("section#contact");
    await expect(contact.locator("h2")).toContainText(
      "Vamos construir algo que funcione"
    );
    await expect(
      contact.locator("a[href='mailto:felipemelog@gmail.com']")
    ).toBeVisible();
    await expect(
      contact.locator("a[href='https://www.linkedin.com/in/felipemelog/']").first()
    ).toBeVisible();
    await expect(contact.locator("form")).toHaveCount(0);
  });
});

test.describe("Composition and responsive", () => {
  test("ordem das secoes segue o mockup", async ({ page }) => {
    await page.goto("/pt");
    const ids = await page
      .locator("main > section")
      .evaluateAll((els) => els.map((el) => el.id));
    expect(ids).toEqual([
      "home",
      "projects",
      "about",
      "carreira",
      "certifications",
      "books",
      "contact",
    ]);
  });

  test("tema salvo vence o sistema", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto("/pt");
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("sem escolha salva, segue o sistema", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.addInitScript(() => localStorage.removeItem("theme"));
    await page.goto("/pt");
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("nao ha overflow horizontal em 320px", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/pt");
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
