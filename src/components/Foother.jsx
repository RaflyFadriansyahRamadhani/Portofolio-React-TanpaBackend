import { useLang } from "../i18n/LanguageContext";

const socials = [
  { href: "https://www.linkedin.com/in/rafly-fadriasnyah-ramadhani", label: "LinkedIn" },
  { href: "https://github.com/RaflyFadriansyahRamadhani", label: "GitHub" },
  { href: "https://www.instagram.com/rafadhan_19", label: "Instagram" },
];

export default function AppFoother() {
  const { t } = useLang();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[54rem] flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs tracking-wide text-faint">
          © 2026 Rafly Fadriansyah Ramadhani
        </p>
        <div className="flex flex-wrap items-center gap-6 text-xs">
          <a href="mailto:fadriansyah1911@gmail.com" className="u-link text-muted">
            {t.footer.email}
          </a>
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
    </footer>
  );
}
