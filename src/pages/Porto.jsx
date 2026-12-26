import { useState } from "react";
import { Link } from "react-router-dom";
import {
  formattedHo,
  formattedTokobunga,
  formattedZis,
  formattedLondry,
  formattedExpiry,
  formattedNovagrade,
} from "../utils/Loadimg";
import { useLang } from "../i18n/LanguageContext";

const images = {
  londry: [
    formattedLondry["Beranda"],
    formattedLondry["Dashboard"],
    formattedLondry["Lacak Pesanan"],
    formattedLondry["Login Admin"],
  ],
  expiry: [
    formattedExpiry["Sampel 1"],
    formattedExpiry["Sampel 2"],
    formattedExpiry["Sampel 3"],
    formattedExpiry["Sampel 4"],
  ],
  novagrade: [
    formattedNovagrade["Cek Nilai"],
    formattedNovagrade["Dashboard Admin"],
    formattedNovagrade["Input Nilai"],
    formattedNovagrade["Validasi Nilai"],
  ],
  homeevent: [formattedHo["home1"], formattedHo["Aboutus"], formattedHo["category"]],
  tokobunga: [
    formattedTokobunga["Home2"],
    formattedTokobunga["Detail About Chart"],
    formattedTokobunga["Explore"],
  ],
  zakatinfak: [
    formattedZis["Home"],
    formattedZis["Zakat Fitrah"],
    formattedZis["Profil"],
    formattedZis["Sedekahku"],
  ],
};

function Carousel({ slides, mobile, label }) {
  const [current, setCurrent] = useState(0);

  const move = (step) => {
    setCurrent((prev) => (prev + step + slides.length) % slides.length);
  };

  return (
    <div className="relative overflow-hidden border border-line bg-surface">
      {mobile ? (
        <div className="flex justify-center py-8">
          <img
            src={slides[current]}
            alt={`${label} — ${current + 1}`}
            className="h-[380px] w-auto border border-line"
          />
        </div>
      ) : (
        <img
          src={slides[current]}
          alt={`${label} — ${current + 1}`}
          className="aspect-[4/3] w-full object-cover object-top"
        />
      )}

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="‹"
            className="u-focus absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-line bg-bg text-muted transition-colors duration-200 ease-out hover:border-accent hover:text-accent"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="›"
            className="u-focus absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-line bg-bg text-muted transition-colors duration-200 ease-out hover:border-accent hover:text-accent"
          >
            ›
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`${index + 1}`}
                className={`u-focus h-1.5 w-1.5 transition-colors duration-200 ease-out ${
                  index === current ? "bg-accent" : "bg-line hover:bg-faint"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Porto() {
  const { t } = useLang();

  return (
    <div className="mx-auto w-full max-w-[54rem] px-6 pb-20 pt-14">
      <header className="max-w-xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-faint">
          {t.portfolio.index}
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink md:text-5xl">
          {t.portfolio.title}
        </h1>
        <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-muted">
          {t.portfolio.intro}
        </p>
      </header>

      <div className="mt-14 space-y-20">
        {t.projectList.map((entry, index) => {
          const project = t.projects[entry.key];
          return (
            <article key={entry.key}>
              <div className="mb-4 flex items-baseline justify-between gap-6 border-b border-line pb-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-faint">
                  {String(index + 1).padStart(2, "0")} — {project.type}
                </p>
                <p className="text-xs tabular-nums text-faint">{project.year}</p>
              </div>

              <Carousel
                slides={images[entry.key]}
                mobile={entry.key === "zakatinfak"}
                label={project.name}
              />

              <div className="mt-6 grid gap-6 md:grid-cols-[1fr_220px] md:gap-10">
                <div>
                  <h2 className="font-display text-2xl font-medium tracking-tight text-ink">
                    {project.name}
                  </h2>
                  <p className="mt-2 max-w-[58ch] text-[15px] leading-relaxed text-muted">
                    {project.overview}
                  </p>
                  {project.note && (
                    <p className="mt-2 max-w-[58ch] text-[13px] leading-relaxed text-faint">
                      {project.note}
                    </p>
                  )}
                  <div className="mt-5 flex flex-wrap items-center gap-6 text-[13px]">
                    <Link to={entry.to} className="u-link font-medium text-accent">
                      {t.ui.caseStudy}
                    </Link>
                    {project.prototype && (
                      <a
                        href={project.prototype}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="u-link text-muted"
                      >
                        {project.prototypeLabel ?? t.ui.prototype}
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="u-link text-muted"
                      >
                        {t.ui.repo}
                      </a>
                    )}
                  </div>
                </div>

                <dl className="space-y-2 text-[13px] md:pt-1">
                  <div className="flex gap-3 border-t border-line pt-2">
                    <dt className="w-16 shrink-0 text-faint">{t.ui.role}</dt>
                    <dd className="text-muted">{project.role}</dd>
                  </div>
                  <div className="flex gap-3 border-t border-line pt-2">
                    <dt className="w-16 shrink-0 text-faint">{t.ui.tools}</dt>
                    <dd className="text-muted">{project.tools}</dd>
                  </div>
                </dl>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
