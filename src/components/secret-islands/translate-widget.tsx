import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Google Translate for visitors. The site itself is English only (one URL per page for Google); visitors pick a
 * language here, we set Google's `googtrans` cookie and reload. The Google script is only loaded when such a cookie
 * exists, so crawlers and English visitors never download it.
 */
const LANGUAGES: { code: string; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "nl", label: "Nederlands", flag: "🇳🇱" },
  { code: "ru", label: "Русский", flag: "🇷🇺" },
  { code: "zh-CN", label: "中文", flag: "🇨🇳" },
  { code: "ko", label: "한국어", flag: "🇰🇷" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
  { code: "th", label: "ไทย", flag: "🇹🇭" },
];

const SCRIPT_ID = "google-translate-script";

function readTarget(): string {
  try {
    const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : "en";
  } catch {
    return "en";
  }
}

function writeCookie(value: string | null) {
  const host = location.hostname;
  // Google reads the cookie on the host and on the parent domain; set/clear both.
  const domains = ["", `; domain=${host}`, host.split(".").length > 2 ? `; domain=.${host.split(".").slice(-2).join(".")}` : ""];
  for (const d of domains) {
    document.cookie = value
      ? `googtrans=${value}; path=/${d}`
      : `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
  }
}

function loadGoogleTranslate() {
  if (document.getElementById(SCRIPT_ID)) return;
  const holder = document.createElement("div");
  holder.id = "google_translate_element";
  holder.style.display = "none";
  document.body.appendChild(holder);
  (window as unknown as { googleTranslateElementInit: () => void }).googleTranslateElementInit = () => {
    const g = (window as unknown as { google?: { translate?: { TranslateElement?: new (o: object, id: string) => unknown } } }).google;
    const TE = g?.translate?.TranslateElement;
    if (TE) new TE({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
  };
  const s = document.createElement("script");
  s.id = SCRIPT_ID;
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.body.appendChild(s);
}

/** Load the widget on pages where the visitor already chose a language. Mount once per page. */
export function useGoogleTranslateAutoload() {
  useEffect(() => {
    if (readTarget() !== "en") loadGoogleTranslate();
  }, []);
}

export function TranslateMenu() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("en");
  const ref = useRef<HTMLDivElement>(null);
  useGoogleTranslateAutoload();

  useEffect(() => setCurrent(readTarget()), []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (code: string) => {
    setOpen(false);
    if (code === current) return;
    writeCookie(code === "en" ? null : `/en/${code}`);
    location.reload();
  };

  const short = current === "zh-CN" ? "中文" : current.toUpperCase();

  return (
    <div ref={ref} className="notranslate relative" translate="no">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Translate this page"
        className="flex h-11 items-center gap-1.5 rounded-full bg-white/[0.07] pl-3 pr-2.5 text-xs font-bold uppercase text-white ring-1 ring-white/15 transition hover:bg-white/15"
      >
        <Globe className="size-4 text-cyan-200" />
        {short}
        <ChevronDown className={cn("size-3.5 transition", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="si-glass-strong absolute right-0 top-14 w-56 origin-top-right overflow-hidden rounded-2xl p-1.5"
          >
            <p className="px-3 pb-1.5 pt-2 text-[11px] font-semibold text-slate-400">Translate with Google</p>
            <ul role="listbox" aria-label="Translate this page" className="max-h-[60vh] overflow-y-auto">
              {LANGUAGES.map((l) => (
                <li key={l.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={l.code === current}
                    lang={l.code}
                    onClick={() => choose(l.code)}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold transition",
                      l.code === current ? "bg-si-cyan/15 text-cyan-200" : "text-slate-200 hover:bg-white/10",
                    )}
                  >
                    <span className="text-lg leading-none">{l.flag}</span>
                    <span className="flex-1">{l.label}</span>
                    {l.code === current ? <Check className="size-4" strokeWidth={3} /> : null}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
