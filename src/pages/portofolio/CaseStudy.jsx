import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LanguageContext";

function Meta({ label, value }) {
  return (
    <div className="border-t border-line pt-2">
      <dt className="text-[11px] uppercase tracking-[0.18em] text-faint">{label}</dt>
      <dd className="mt-1 text-[13px] text-muted">{value}</dd>
    </div>
  );
}

function Block({ section }) {
  return (
    <section className="border-t border-line py-8">
      <div className="grid gap-4 md:grid-cols-[130px_1fr] md:gap-10">
        <h2 className="text-[11px] uppercase tracking-[0.2em] text-faint md:pt-1">
          {section.title}
        </h2>
        <div className="max-w-[62ch]">
          {section.kind === "text" && (
            <p className="text-[15px] leading-[1.75] text-muted">{section.text}</p>
          )}

          {(section.kind === "list" || section.kind === "ordered") && (
            <ul className="space-y-2">
              {section.items.map((item) => (
                <li
                  key={item}
                  className="relative pl-5 text-[15px] leading-[1.7] text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-line"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}

          {section.kind === "features" && (
            <dl className="space-y-4">
              {section.items.map((item) => (
                <div key={item.title}>
                  <dt className="text-[15px] font-medium text-ink">{item.title}</dt>
                  <dd className="mt-0.5 text-[15px] leading-[1.7] text-muted">
                    {item.desc}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {section.kind === "pairs" && (
            <ul className="space-y-4">
              {section.items.map((item) => (
                <li key={item.label} className="text-[15px] leading-[1.7] text-muted">
                  <span className="font-medium text-ink">{item.label}: </span>
                  {item.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default function CaseStudy({ project }) {
  const { t } = useLang();

  return (
    <div className="mx-auto w-full max-w-[54rem] px-6 pb-24 pt-12">
      <Link to="/porto" className="u-link text-[13px] text-muted">
        ← {t.ui.back}
      </Link>

      <header className="mt-8 max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-faint">
          {project.type} · {project.year}
        </p>
        <h1 className="mt-4 text-balance font-display text-4xl font-medium tracking-tight text-ink md:text-5xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-muted">
          {project.intro}
        </p>
        {project.note && (
          <p className="mt-2 max-w-[58ch] text-[13px] leading-relaxed text-faint">
            {project.note}
          </p>
        )}
      </header>

      <dl className="mt-10 grid gap-6 sm:grid-cols-3">
        <Meta label={t.ui.role} value={project.role} />
        <Meta label={t.ui.platform} value={project.platform} />
        <Meta label={t.ui.tools} value={project.tools} />
      </dl>

      <div className="mt-10">
        {project.sections.map((section) => (
          <Block key={section.title} section={section} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-8">
        {project.prototype && (
          <a
            href={project.prototype}
            target="_blank"
            rel="noopener noreferrer"
            className="u-focus inline-flex items-center gap-2 bg-accent px-5 py-3 text-[13px] font-medium tracking-wide text-accent-ink transition-colors duration-200 ease-out hover:bg-accent-hover"
          >
            {project.linkLabel ?? t.ui.designLink}
            <span aria-hidden="true">→</span>
          </a>
        )}
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="u-focus inline-flex items-center gap-2 border border-line px-5 py-3 text-[13px] font-medium tracking-wide text-ink transition-colors duration-200 ease-out hover:border-accent hover:text-accent"
          >
            {t.ui.repo}
            <span aria-hidden="true">→</span>
          </a>
        )}
        <Link
          to="/porto"
          className="u-focus inline-flex items-center gap-2 border border-line px-5 py-3 text-[13px] font-medium tracking-wide text-ink transition-colors duration-200 ease-out hover:border-accent hover:text-accent"
        >
          {t.ui.back}
        </Link>
      </div>
    </div>
  );
}
