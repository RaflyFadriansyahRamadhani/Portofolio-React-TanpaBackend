import { useEffect, useLayoutEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import AppNavbar from "./components/Navbar";
import AppFoother from "./components/Foother";
import BatikMotif from "./components/BatikMotif";
import { useLang } from "./i18n/LanguageContext";
import Home from "./pages/Home";
import Porto from "./pages/Porto";
import Contact from "./pages/Contact";
import Homeevent from "./pages/portofolio/Homeevent";
import Tokobunga from "./pages/portofolio/Tokobunga";
import Zakatinfak from "./pages/portofolio/Zakatinfak";
import Londry from "./pages/portofolio/Londry";
import Expiry from "./pages/portofolio/Expiry";
import Novagrade from "./pages/portofolio/Novagrade";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function BackToTopButton() {
  const { lang } = useLang();
  const [visible, setVisible] = useState(false);
  const label = lang === "id" ? "Kembali ke atas" : "Back to top";

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 400);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={label}
      title={label}
      className="u-focus fixed bottom-[calc(72px_+_env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-2 rounded-full border border-line bg-[color:var(--nav-bg)] px-4 py-3 text-sm font-medium text-ink shadow-lg backdrop-blur transition-colors duration-200 ease-out hover:border-accent hover:text-accent sm:bottom-6 sm:right-6"
    >
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m6 11 6-6 6 6" />
      </svg>
      <span>{label}</span>
    </button>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative flex min-h-screen flex-col">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <BatikMotif
            id="batik-field"
            variant="field"
            className="h-full w-full opacity-[0.10] dark:opacity-[0.11]"
            style={{ "--batik-strength": "0.45" }}
          />
        </div>

        <AppNavbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/porto" element={<Porto />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/portofolio/homeevent" element={<Homeevent />} />
            <Route path="/portofolio/tokobunga" element={<Tokobunga />} />
            <Route path="/portofolio/zakatinfak" element={<Zakatinfak />} />
            <Route path="/portofolio/londry" element={<Londry />} />
            <Route path="/portofolio/expiry" element={<Expiry />} />
            <Route path="/portofolio/novagrade" element={<Novagrade />} />
          </Routes>
        </main>

        <div className="relative h-[84px] w-full overflow-hidden border-t border-line">
          <BatikMotif
            id="batik-band"
            variant="stripFoot"
            drift
            className="h-full w-full opacity-[0.45] dark:opacity-[0.5]"
          />
        </div>

        <AppFoother />
        <BackToTopButton />

        {/* Ruang untuk tab bar ponsel supaya isi paling bawah tidak tertutup. */}
        <div
          aria-hidden="true"
          className="h-[calc(56px+env(safe-area-inset-bottom))] sm:hidden"
        />
      </div>
    </Router>
  );
}

export default App;
