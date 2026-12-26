import { useLang } from "../i18n/LanguageContext";
import { languages } from "../i18n/content";

export default function LangToggle() {
  const { lang, setLang, t } = useLang();

  return (
    <div
      className="flex items-center gap-1"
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
              "u-focus rounded-sm px-1.5 py-1 text-[11px] font-medium tracking-[0.12em] transition-colors duration-200 ease-out",
              active ? "text-accent" : "text-faint hover:text-ink",
            ].join(" ")}
          >
            {language.short}
          </button>
        );
      })}
    </div>
  );
}
