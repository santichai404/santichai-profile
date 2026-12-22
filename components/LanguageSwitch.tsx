"use client";

import { cn } from "@/lib/utils";
import { localePaths, type Locale } from "@/data/content";

const options: { locale: Locale; short: string; name: string }[] = [
  { locale: "en", short: "EN", name: "English" },
  { locale: "th", short: "TH", name: "ภาษาไทย" },
];

/** The id of the section being read, so the other language opens at the same place. */
function currentSection() {
  let id = "";
  document.querySelectorAll("section[id]").forEach((section) => {
    if (section.getBoundingClientRect().top < window.innerHeight / 3) id = section.id;
  });
  return id === "home" ? "" : id;
}

export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex rounded-full border border-rim/50 p-0.5 text-xs font-semibold"
    >
      {options.map((option) => (
        // A plain link: each language has its own <html lang>, so this is a full page load.
        <a
          key={option.locale}
          href={localePaths[option.locale]}
          hrefLang={option.locale}
          lang={option.locale}
          aria-label={option.name}
          aria-current={option.locale === locale ? "page" : undefined}
          onClick={(event) => {
            if (option.locale === locale) {
              event.preventDefault();
              return;
            }
            const id = currentSection();
            event.currentTarget.hash = id;
          }}
          className={cn(
            "focus-ring grid h-8 w-9 place-items-center rounded-full transition-colors",
            option.locale === locale ? "bg-ink text-black" : "text-muted hover:text-ink"
          )}
        >
          {option.short}
        </a>
      ))}
    </div>
  );
}
