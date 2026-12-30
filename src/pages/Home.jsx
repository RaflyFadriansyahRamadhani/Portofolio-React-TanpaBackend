import { Link } from "react-router-dom";
import IdCard from "../components/IdCard";
import { useLang } from "../i18n/LanguageContext";
import BatikMotif from "../components/BatikMotif";
import Reveal from "../components/Reveal";
import qrSkripsi from "../assets/qr-skripsi.svg";
import qrSsm from "../assets/qr-ssm.svg";

const PUBLICATION_QR = { skripsi: qrSkripsi, ssm: qrSsm };

const CV_PATH = "/CV Rafly Fadriansyah Ramadhani.pdf";

const socials = [
  { href: "https://www.linkedin.com/in/rafly-fadriasnyah-ramadhani", label: "LinkedIn" },
  { href: "https://github.com/RaflyFadriansyahRamadhani", label: "GitHub" },
  { href: "https://www.instagram.com/rafadhan_19", label: "Instagram" },
];

const metaClass = "text-[11px] uppercase tracking-[0.2em] text-faint";

function Section({ index, label, children }) {
  return (
    <section>
      <div className="mx-auto w-full max-w-[54rem] px-6">
        <Reveal className="h-[64px] w-full">
          <BatikMotif
            id={`batik-rule-${index}`}
            variant="divider"
            className="h-full w-full opacity-[0.55] dark:opacity-[0.6]"
          />
        </Reveal>
      </div>
      <div className="mx-auto grid w-full max-w-[54rem] gap-6 px-6 pb-14 pt-10 md:grid-cols-[130px_1fr] md:gap-10 md:pb-20 md:pt-14">
        <div className="flex items-baseline gap-3 md:block md:pt-1">
          <p className="text-[10px] tabular-nums tracking-[0.22em] text-accent">
            {index}
          </p>
          <h2 className={`${metaClass} md:mt-1.5`}>{label}</h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function EntryList({ items }) {
  return (
    <div className="space-y-10">
      {items.map((item) => (
        <div key={item.title + item.period}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-xl font-medium tracking-tight text-ink">
              {item.title}
            </h3>
            <p className="text-xs tabular-nums tracking-wide text-faint">
              {item.period}
            </p>
          </div>
          <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-muted">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const { t } = useLang();

  return (
    <div>
      {/* Hero */}
      <section className="relative border-b border-line">
        <div className="relative mx-auto w-full max-w-[54rem] px-6 pb-14 pt-14 md:pb-20 md:pt-20">
          <div className="grid gap-10 md:grid-cols-[1fr_220px] md:items-end md:gap-12">
            <div>
              <p className={`hidden items-center gap-3 md:flex ${metaClass}`}>
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                {t.hero.kicker}
              </p>

              <h1 className="mt-7 text-balance font-display text-[2.6rem] font-medium leading-[0.95] tracking-[-0.02em] text-ink sm:text-[3.4rem] md:text-[3.2rem] lg:text-[4.1rem]">
                Rafly Fadriansyah Ramadhani
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-[1.35] text-muted md:text-xl">
                {t.hero.sub.split("·").map((part) => (
                  <span key={part} className="block">
                    {part.trim()}
                  </span>
                ))}
              </p>
              <p className="mt-2 max-w-xl text-sm text-faint">{t.hero.specialties}</p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="u-focus inline-flex items-center gap-2 bg-accent px-5 py-3 text-[13px] font-medium tracking-wide text-accent-ink transition-colors duration-200 ease-out hover:bg-accent-hover"
                >
                  {t.hero.contact}
                  <span aria-hidden="true">→</span>
                </Link>
                <a
                  href={CV_PATH}
                  download="CV_Rafly_Fadriansyah_Ramadhani.pdf"
                  className="u-focus inline-flex items-center gap-2 border border-line px-5 py-3 text-[13px] font-medium tracking-wide text-ink transition-colors duration-200 ease-out hover:border-accent hover:text-accent"
                >
                  {t.hero.cv}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="u-link text-muted"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="order-first md:order-none">
              <p className={`mb-3 flex items-center gap-3 md:hidden ${metaClass}`}>
                <span className="h-px w-6 shrink-0 bg-accent sm:w-8" aria-hidden="true" />
                {t.hero.kicker}
              </p>
              <IdCard card={t.idCard} />
            </div>
          </div>
        </div>
      </section>

      {/* Batik band */}
      <div className="relative h-[84px] w-full overflow-hidden">
        <BatikMotif
          id="batik-hero-band"
          variant="strip"
          drift
          className="h-full w-full opacity-[0.45] dark:opacity-[0.5]"
        />
      </div>

      {/* Facts */}
      <div className="border-b border-line">
        <dl className="mx-auto grid w-full max-w-[54rem] gap-y-5 px-6 py-6 sm:grid-cols-3 sm:gap-y-0 sm:py-7">
          {t.facts.map((fact, i) => (
            <div
              key={fact.label}
              className={i === 0 ? "" : "sm:border-l sm:border-line sm:pl-6"}
            >
              <dt className="text-[10px] uppercase tracking-[0.2em] text-faint">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-[13px] leading-snug text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Tentang */}
      <Section index="01" label={t.sections.about}>
        <p className="max-w-[62ch] text-pretty text-[15px] leading-[1.75] text-muted">
          {t.about}
        </p>
      </Section>

      {/* Pengalaman */}
      <Section index="02" label={t.sections.skills}>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {t.skills.map((group) => (
            <div key={group.title}>
              <h3 className="border-b border-line pb-2 text-[11px] uppercase tracking-[0.18em] text-faint">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="text-[14px] leading-[1.6] text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section index="03" label={t.sections.experience}>
        <div className="space-y-12">
          {t.experience.map((job) => (
            <article key={job.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-2xl font-medium tracking-tight text-ink">
                  {job.title}
                </h3>
                <p className="text-xs tabular-nums tracking-wide text-faint">
                  {job.period}
                </p>
              </div>
              <p className="mt-1.5 text-sm text-muted">
                {job.org} <span className="text-faint">· {job.place}</span>
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-faint">
                {job.type} · {job.duration}
              </p>
              <ul className="mt-4 space-y-2">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="relative max-w-[62ch] pl-5 text-[15px] leading-[1.7] text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-line"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section index="04" label={t.sections.education}>
        <EntryList items={t.education} />
      </Section>

      <Section index="05" label={t.sections.publications}>
        <div className="space-y-10">
          {t.publications.map((item) => (
            <article
              key={item.href}
              className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-8"
            >
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-medium leading-snug tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs tabular-nums tracking-wide text-faint">
                  {item.kind} · {item.year}
                </p>
                <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
                <p className="mt-3 text-[12px] leading-relaxed text-faint">
                  {t.ui.supervisor}: {item.supervisor}
                  <span className="px-1.5" aria-hidden="true">
                    ·
                  </span>
                  {t.ui.defended}: {item.defended}
                </p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-link mt-3 inline-block text-[13px] font-medium text-accent"
                >
                  {t.ui.libraryRecord} ↗
                </a>
              </div>

              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.ui.libraryRecord}: ${item.title}`}
                className="u-focus w-16 shrink-0 self-start rounded-md border border-line bg-white p-1.5 sm:w-20 sm:p-2"
              >
                <img src={PUBLICATION_QR[item.qr]} alt="" className="block h-full w-full" />
              </a>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-[62ch] text-[12px] leading-relaxed text-faint">
          {t.ui.libraryNote}
        </p>
      </Section>

      <Section index="06" label={t.sections.organisations}>
        <EntryList items={t.organisations} />
      </Section>

      <Section index="07" label={t.sections.certifications}>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {t.certifications.map((cert) => (
            <li key={cert.name} className="border-t border-line py-3">
              <p className="text-[15px] font-medium text-ink">{cert.name}</p>
              {cert.detail && (
                <p className="mt-0.5 text-sm text-muted">{cert.detail}</p>
              )}
              {cert.file && (
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-link mt-1 inline-block text-[13px] font-medium text-accent"
                >
                  {t.ui.certificate}
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section index="08" label={t.sections.projects}>
        <div className="divide-y divide-line border-y border-line">
          {t.projectList.map((entry, i) => {
            const project = t.projects[entry.key];
            return (
              <Link
                key={entry.key}
                to={entry.to}
                className="u-focus group flex flex-col gap-1 py-5 transition-colors duration-200 ease-out sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-[10px] tabular-nums tracking-[0.18em] text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-display text-lg font-medium tracking-tight text-ink transition-colors duration-200 ease-out group-hover:text-accent">
                      {project.name}
                    </p>
                    <p className="mt-1 text-[12px] text-faint">
                      {project.role} · {project.tools}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs tabular-nums text-faint">
                    {project.year}
                  </span>
                  <span
                    className="text-sm text-faint transition-all duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <Link
          to="/porto"
          className="u-link mt-8 inline-block text-[13px] font-medium text-accent"
        >
          {t.ui.viewAll}
        </Link>
      </Section>
    </div>
  );
}
