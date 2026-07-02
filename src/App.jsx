import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Packages from "./components/Packages";
import Contact from "./components/Contact";
import FloatingButtons from "./components/FloatingButtons";
import { siteData } from "./data/siteData";

const App = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050505] text-white">
      <Navbar />
      <main>
        <Home />
        <Packages />
        <Contact />
      </main>
      <FloatingButtons />
      <footer className="border-t border-white/10 bg-[#080808] px-5 py-8 text-center text-sm text-white/60">
        <p className="font-semibold text-white">{siteData.brandName}</p>
        <p className="mt-2">
          Copyright 2026 {siteData.shortName}. Made with love for BGMI players.
        </p>
      </footer>
    </div>
  );
};

export default App;
