import { useLang } from "../i18n/LanguageContext";
import { languages } from "../i18n/content";

export default function LangToggle() {
  const { lang, setLang, t } = useLang();

  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-[color:var(--nav-line)] bg-[color:var(--nav-chip)] p-0.5"
      role="group"
      aria-label={t.ui.langGroup}
    >
      {languages.map((language) => {
        const active = language.code === lang;
        return (
          <button
            key={language.code}
            type="button"
            onClick={() => setLang(language.code)}
            aria-pressed={active}
            aria-label={language.label}
            className={[
              "u-focus flex min-h-[30px] min-w-[32px] items-center justify-center rounded-full px-2 text-[11px] font-medium tracking-[0.12em] transition-colors duration-200 ease-out",
              active
                ? "bg-[color:var(--nav-seg)] text-ink shadow-[0_1px_2px_rgba(0,0,0,0.10)]"
                : "text-faint hover:text-ink",
            ].join(" ")}
          >
            {language.short}
          </button>
        );
      })}
    </div>
  );
}
