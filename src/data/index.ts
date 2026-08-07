import { en } from "./en";
import { ar } from "./ar";
import { es } from "./es";
import type { Lang, Link, SiteCopy } from "./types";

export const languages: Lang[] = ["en", "ar", "es"];
export const copies: Record<Lang, SiteCopy> = { en, ar, es };

export function isLang(value: string | undefined): value is Lang {
  return value === "en" || value === "ar" || value === "es";
}

export function resolveHref(lang: Lang, href: string): string {
  if (
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("/") ||
    href.startsWith("#")
  ) {
    return href;
  }

  const [slug, hash] = href.split("#");
  return `/${lang}/${slug ? `${slug}/` : ""}${hash ? `#${hash}` : ""}`;
}

export function linkAttrs(link: Link): { target?: string; rel?: string } {
  return link.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
