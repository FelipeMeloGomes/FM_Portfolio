export function getAssetPath(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const clean = path.replace(/^\//, "");
  return `${base}${clean}`;
}

export function getLocale(): "pt" | "en" {
  const w = window as Window & { __PORTFOLIO_LOCALE__?: string };
  return w.__PORTFOLIO_LOCALE__ === "en" ? "en" : "pt";
}
