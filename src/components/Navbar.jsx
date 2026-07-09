import { useState } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX, FiZap } from "react-icons/fi";
import logo from "../assets/logo-small.jpg";
import { siteData } from "../data/siteData";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/55 backdrop-blur-xl"
    >
      <div className="grid w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-4 px-4 py-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:px-10">
        <a href="#home" className="justify-self-start flex min-w-0 items-center gap-3" onClick={() => setIsOpen(false)}>
          <img
            src={logo}
            alt="Millionaire and Carders Pop Store logo"
            width="44"
            height="44"
            decoding="async"
            className="h-11 w-11 shrink-0 rounded-md border border-[#F5B400]/40 object-cover"
          />
          <span className="brand-wordmark truncate text-lg leading-tight sm:text-xl">
            {siteData.brandDisplayName}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex md:justify-self-center">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-semibold text-white/70 transition hover:text-[#F5B400]">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block md:justify-self-end">
          <a
            href="#packages"
            className="inline-flex items-center gap-2 rounded-md bg-[#F5B400] px-5 py-3 text-sm font-black text-black shadow-[0_0_24px_rgba(245,180,0,0.32)] transition hover:-translate-y-0.5 hover:bg-white"
          >
            <FiZap /> Order Now
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-md border border-white/10 bg-white/5 text-xl justify-self-end md:hidden"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-white/10 bg-black/90 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex w-full flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-3 font-semibold text-white/80 hover:bg-white/5 hover:text-[#F5B400]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#packages"
              onClick={() => setIsOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#F5B400] px-5 py-3 font-black text-black"
            >
              <FiZap /> Order Now
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
