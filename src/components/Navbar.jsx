import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import circlelogo from "../assets/circlelogo.png";
import ThemeToggle from "./ThemeToggle";
import LangToggle from "./LangToggle";
import { useLang } from "../i18n/LanguageContext";

// Ikon kecil untuk tab bar di ponsel. Digambar inline supaya tidak menambah
// permintaan jaringan dan tetap tajam di layar Retina.
function HomeIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5" />
      <path d="M6.5 9.5V20h11V9.5" />
    </svg>
  );
}

function GridIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
    </svg>
  );
}

function MailIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4.5 7.5 7.5 5.5 7.5-5.5" />
    </svg>
  );
}

export default function AppNavbar() {
  const { t } = useLang();

  // Bar-nya bening di paling atas, lalu menguat setelah halaman digeser.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/", label: t.nav.home, Icon: HomeIcon },
    { to: "/porto", label: t.nav.portfolio, Icon: GridIcon },
    { to: "/contact", label: t.nav.contact, Icon: MailIcon },
  ];

  return (
    <>
      <header
        className={[
          "sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-out",
          scrolled
            ? "border-b border-[color:var(--nav-line)] bg-[color:var(--nav-bg)] shadow-[0_1px_0_0_var(--nav-line)] backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <nav className="mx-auto flex h-16 w-full max-w-[54rem] items-center justify-between gap-2 px-3 sm:px-6">
          <Link
            to="/"
            className="u-focus group flex min-w-0 items-center gap-2 rounded-full sm:gap-3"
            aria-label={t.ui.mainNav}
          >
            <img
              src={circlelogo}
              alt=""
              className="h-8 w-8 shrink-0 transition-opacity duration-200 ease-out group-hover:opacity-80"
            />
            <span className="min-w-0 truncate text-[12px] font-medium tracking-tight text-ink sm:text-[13px]">
              Rafly Fadriansyah Ramadhani
            </span>
          </Link>

          {/* Layar lebar: semua tujuan ada di bar atas. */}
          <div className="hidden shrink-0 items-center gap-1 sm:flex">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  [
                    "u-focus rounded-full px-3.5 py-2 text-[13px] transition-colors duration-200 ease-out",
                    isActive
                      ? "bg-[color:var(--nav-chip)] font-medium text-ink"
                      : "text-muted hover:bg-[color:var(--nav-chip)] hover:text-ink",
                  ].join(" ")
                }
              >
                {label}
              </NavLink>
            ))}

            <span className="mx-2 h-4 w-px shrink-0 bg-[color:var(--nav-line)]" aria-hidden="true" />
            <LangToggle />
            <span className="mx-1.5 h-4 w-px shrink-0 bg-[color:var(--nav-line)]" aria-hidden="true" />
            <ThemeToggle />
          </div>

          {/* Ponsel: di bar atas cuma pengaturan, tujuannya pindah ke bawah
              supaya terjangkau ibu jari. */}
          <div className="flex shrink-0 items-center gap-2 sm:hidden">
            <LangToggle />
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <nav
        aria-label={t.ui.mainNav}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--nav-line)] bg-[color:var(--nav-bg)] pb-[env(safe-area-inset-bottom)] backdrop-blur-xl backdrop-saturate-150 sm:hidden"
      >
        <div className="mx-auto flex w-full max-w-[54rem] items-stretch justify-around px-2">
          {links.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                [
                  "u-focus flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1.5 text-[11px] transition-colors duration-200 ease-out",
                  isActive ? "font-medium text-accent" : "text-faint",
                ].join(" ")
              }
            >
              <Icon className="h-5 w-5" />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
