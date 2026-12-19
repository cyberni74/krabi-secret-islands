import { useRouter, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { LANGS, type Lang } from "./content";
import { LangOverrideContext, parseLang } from "./lang-context";
import { useLang, useSI } from "./store";

/**
 * Makes the page render in the URL language (`/en/…`; no prefix = German) on the server and during hydration,
 * then hands over to the client store. The page language NEVER depends on the browser language: one URL = one language
 * (stable for Google and faster). A dismissible banner (<LangSuggestBanner>) offers the matching language version.
 */
export function LangBoundary({ urlLang, children }: { urlLang?: Lang; children: ReactNode }) {
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const next = urlLang ?? "en";
    if (next !== useSI.getState().lang) useSI.setState({ lang: next });
    setSettled(true);
  }, [urlLang]);

  return <LangOverrideContext.Provider value={settled ? null : (urlLang ?? "en")}>{children}</LangOverrideContext.Provider>;
}

export function LangSuggestBanner(_props: { available: Lang[] }) {
  // English-only site: no language versions to suggest (visitors translate with the Google widget in the header).
  void _props;
  return null;
}

/** Language from the current URL (`?lang=` internally, `/en` in the browser), undefined for German. */
export function useUrlLang(): Lang | undefined {
  return useRouterState({ select: (s) => parseLang((s.location.search as Record<string, unknown>).lang) });
}

/** Switch language and keep the URL language-addressable (`?lang=en`, German = no parameter). */
export function useSwitchLang() {
  const router = useRouter();
  const setLang = useSI((s) => s.setLang);
  return (l: Lang) => {
    setLang(l);
    const loc = router.state.location;
    const params = new URLSearchParams(loc.searchStr);
    if (l === "de") params.delete("lang");
    else params.set("lang", l);
    const qs = params.toString();
    const href = `${loc.pathname}${qs ? `?${qs}` : ""}${loc.hash ? `#${loc.hash}` : ""}`;
    if (href !== loc.href) void router.navigate({ href, replace: true, resetScroll: false });
  };
}

/** Keeps <html lang> in sync with the visible language (the SSR <html> tag comes from __root). */
export function useHtmlLang() {
  const lang = useLang();
  useEffect(() => {
    document.documentElement.lang = LANGS.find((l) => l.id === lang)?.html ?? lang;
  }, [lang]);
}
