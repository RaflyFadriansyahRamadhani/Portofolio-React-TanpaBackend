import { Link, NavLink } from "react-router-dom";
import circlelogo from "../assets/circlelogo.png";
import ThemeToggle from "./ThemeToggle";
import LangToggle from "./LangToggle";
import { useLang } from "../i18n/LanguageContext";

export default function AppNavbar() {
  const { t } = useLang();

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/porto", label: t.nav.portfolio },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <nav className="mx-auto flex h-16 w-full max-w-[54rem] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <Link
          to="/"
          className="u-focus group flex shrink-0 items-center gap-2 rounded-sm sm:gap-3"
          aria-label={t.nav.homeLabel}
        >
          <img
            src={circlelogo}
            alt=""
            className="h-7 w-7 shrink-0 transition-opacity duration-200 ease-out group-hover:opacity-80 dark:invert"
          />
          <span className="hidden text-[13px] font-medium tracking-tight text-ink sm:inline">
            Rafly Fadriansyah
          </span>
        </Link>

        <div className="flex items-center gap-0.5 sm:gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                [
                  "u-focus relative rounded-sm px-1.5 py-2 text-[13px] transition-colors duration-200 ease-out sm:px-3",
                  isActive
                    ? "text-ink after:absolute after:inset-x-1.5 sm:after:inset-x-3 after:-bottom-px after:h-px after:bg-accent"
                    : "text-muted hover:text-ink",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}

          <span className="mx-1.5 hidden h-4 w-px shrink-0 bg-line sm:block sm:mx-2" aria-hidden="true" />
          <LangToggle />
          <span className="mx-1 hidden h-4 w-px shrink-0 bg-line sm:block sm:mx-1.5" aria-hidden="true" />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
