import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppNavbar from "./components/Navbar";
import AppFoother from "./components/Foother";
import BatikMotif from "./components/BatikMotif";
import Home from "./pages/Home";
import Porto from "./pages/Porto";
import Contact from "./pages/Contact";
import Homeevent from "./pages/portofolio/Homeevent";
import Tokobunga from "./pages/portofolio/Tokobunga";
import Zakatinfak from "./pages/portofolio/Zakatinfak";
import Londry from "./pages/portofolio/Londry";
import Expiry from "./pages/portofolio/Expiry";
import Novagrade from "./pages/portofolio/Novagrade";

function App() {
  return (
    <Router>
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
