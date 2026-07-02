import { motion } from "framer-motion";
import { FiArrowRight, FiCheckCircle, FiHeadphones, FiShield, FiZap } from "react-icons/fi";
import heroBlurImage from "../assets/bgmi-hero-blur.jpg";
import heroImage from "../assets/bgmi-hero.jpg";
import logo from "../assets/logo-small.jpg";
import { siteData } from "../data/siteData";

const stats = [
  { icon: <FiZap />, label: "Instant Delivery", value: "10 min" },
  { icon: <FiShield />, label: "Safe Process", value: "100%" },
  { icon: <FiHeadphones />, label: "Live Support", value: "24/7" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const Home = () => {
  const whatsappLink = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(
    "Hi,\nI want to know about BGMI Popularity packages."
  )}`;

  return (
    <section id="home" className="hero-shell relative overflow-hidden px-4 pb-20 pt-28 md:px-6 lg:pt-32">
      <div className="hero-grid-bg absolute inset-0 -z-10" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute left-1/2 top-28 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-[#c88b00]/10 blur-[90px]"
      />

      <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <motion.div
            variants={fadeUp}
            className="mx-auto mb-5 inline-flex items-center gap-2 rounded-md border border-[#b9850a]/35 bg-[#b9850a]/10 px-3 py-2 text-xs font-black uppercase tracking-wide text-[#d7a11b] lg:mx-0"
          >
            <FiCheckCircle /> Trusted BGMI Popularity Store
          </motion.div>

          <motion.h1 variants={fadeUp} className="mx-auto max-w-4xl text-5xl font-black uppercase leading-[0.94] sm:text-6xl lg:mx-0 xl:text-7xl">
            Level Up Your <span className="gold-text">BGMI Popularity</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/68 lg:mx-0">
            Premium popularity packages for players who want fast delivery, clean support, and direct ordering without complicated steps.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#packages"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-b from-[#f2c24d] to-[#d49400] px-7 py-4 font-black text-black shadow-[0_18px_40px_rgba(212,148,0,0.18)]"
            >
              View Packages <FiArrowRight />
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-[#b9850a]/45 bg-white/[0.025] px-7 py-4 font-black text-[#e0ad2e] transition hover:bg-[#b9850a]/10"
            >
              Contact on WhatsApp
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-9 grid gap-3 sm:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label} className="stat-tile group rounded-lg p-4 text-left">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-md border border-[#d8a21b]/25 bg-[#d8a21b]/10 text-xl text-[#d8a21b] transition group-hover:bg-[#d8a21b] group-hover:text-black">
                    {item.icon}
                  </span>
                  <span>
                    <span className="block text-2xl font-black leading-none text-white">{item.value}</span>
                    <span className="mt-1 block text-[0.68rem] font-black uppercase tracking-[0.14em] text-white/50">{item.label}</span>
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="relative"
        >
          <div className="hero-poster hero-media-box relative mx-auto w-full overflow-hidden rounded-xl p-2">
            <img
              src={heroBlurImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-105 object-cover opacity-18 blur-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/38 via-black/10 to-black/18" />
            <img
              src={heroImage}
              alt="BGMI popularity promotion"
              width="1536"
              height="1024"
              fetchPriority="high"
              decoding="async"
              className="relative z-10 h-full w-full object-contain"
            />
            <div className="pointer-events-none absolute inset-0 z-20 rounded-xl ring-1 ring-[#b9850a]/35" />
          </div>

          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-30 mx-auto -mt-4 w-[min(92%,520px)] rounded-lg border border-white/10 bg-black/78 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.34)] backdrop-blur-md"
          >
              <div className="flex items-center gap-3">
                <img
                  src={logo}
                  alt=""
                  width="44"
                  height="44"
                  loading="lazy"
                  decoding="async"
                  className="h-11 w-11 rounded-md border border-[#b9850a]/35 object-cover"
                />
                <div>
                  <p className="text-xs font-black uppercase tracking-wide text-[#d8a21b]">Popularity Delivered</p>
                  <p className="text-2xl font-black text-white">25,000,000+</p>
                </div>
              </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
