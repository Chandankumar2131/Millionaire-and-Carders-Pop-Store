import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { GiLaurelsTrophy, GiSteelwingEmblem } from "react-icons/gi";
import { FiCheck } from "react-icons/fi";
import { siteData } from "../data/siteData";

const benefits = ["Instant Delivery", "100% Safe", "24/7 Support"];
const eliteBenefits = ["Best Price", "VIP Support", "Priority Delivery"];

const tierStyles = {
  gold: {
    icon: "*",
    wrap: "from-[#ffe4a3] via-[#d99600] to-[#6e4907]",
    text: "text-[#e8a900]",
    glow: "shadow-[0_0_24px_rgba(245,180,0,0.18)]",
  },
  silver: {
    icon: "*",
    wrap: "from-white via-[#aeb4bd] to-[#3f444a]",
    text: "text-[#d7dce3]",
    glow: "shadow-[0_0_22px_rgba(210,220,235,0.14)]",
  },
  winged: {
    icon: <GiSteelwingEmblem />,
    wrap: "from-[#ffe9a5] via-[#d99b00] to-[#7d5300]",
    text: "text-[#e8a900]",
    glow: "shadow-[0_0_26px_rgba(245,180,0,0.2)]",
  },
  blue: {
    icon: "*",
    wrap: "from-[#d7f0ff] via-[#2d9cff] to-[#103b91]",
    text: "text-[#d9eaff]",
    glow: "shadow-[0_0_28px_rgba(45,156,255,0.22)]",
  },
  helmet: {
    icon: <GiLaurelsTrophy />,
    wrap: "from-[#fff0a8] via-[#d99b00] to-[#704800]",
    text: "text-[#e8a900]",
    glow: "shadow-[0_0_30px_rgba(245,180,0,0.22)]",
  },
};

const RankEmblem = ({ tier }) => {
  const style = tierStyles[tier] ?? tierStyles.gold;

  return (
    <motion.div
      animate={{ y: [0, -5, 0], rotate: [0, 1.2, 0] }}
      transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
      className="relative mx-auto h-20 w-20"
    >
      <div className={`absolute inset-4 rounded-full bg-gradient-to-br ${style.wrap} blur-lg opacity-30`} />
      <div className={`rank-spikes absolute inset-2 rounded-full bg-gradient-to-br ${style.wrap} ${style.glow} opacity-90`} />
      <div className="absolute inset-[14px] rounded-full border border-black/45 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.55),rgba(255,255,255,0)_24%),linear-gradient(145deg,rgba(0,0,0,0.1),rgba(0,0,0,0.68))]" />
      <div className="absolute inset-[24px] grid place-items-center rounded-full border border-white/25 bg-black/45 text-[2rem] font-black text-white drop-shadow-[0_3px_5px_rgba(0,0,0,0.75)]">
        {style.icon}
      </div>
    </motion.div>
  );
};

const Packages = () => {
  const createWhatsappLink = (packageName) => {
    const message = `Hi,\nI want to purchase the ${packageName} Package.`;
    return `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="packages" className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mx-auto flex max-w-2xl items-center justify-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#9b6a08] to-[#9b6a08]" />
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#d69a16]">Best Selling</p>
            <span className="h-px flex-1 bg-gradient-to-r from-[#9b6a08] via-[#9b6a08] to-transparent" />
          </div>
          <h2 className="mt-3 text-4xl font-black uppercase italic tracking-wide md:text-5xl">
            Popularity <span className="gold-text">Packages</span>
          </h2>
          <p className="mt-4 text-white/60">Choose your boost, message directly, and get fast delivery with live support.</p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {siteData.packages.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -7, scale: 1.01 }}
              className="package-card group relative flex min-h-[438px] flex-col overflow-hidden rounded-lg px-5 pb-5 pt-4 text-center"
            >
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#c88b00] to-transparent opacity-55" />
              <div className="absolute right-0 top-0 h-20 w-20 bg-[#F5B400]/5 blur-2xl transition group-hover:bg-[#F5B400]/14" />

              <RankEmblem tier={item.tier} />

              <h3 className={`mt-4 text-4xl font-black uppercase italic leading-none tracking-tight drop-shadow-[0_3px_0_rgba(0,0,0,0.55)] ${tierStyles[item.tier]?.text ?? "text-[#e8a900]"}`}>
                {item.amount}
              </h3>
              <p className="mt-2 text-sm font-black uppercase tracking-wide text-white/85">Popularity</p>
              <div className="mx-auto mt-4 h-px w-24 bg-[#b57900]/35" />
              <p className="mt-5 text-3xl font-black tracking-tight text-white">{item.price}</p>

              <div className="mt-5 space-y-2.5 pb-5 text-left text-sm font-semibold text-white/75">
                {(item.tier === "helmet" ? eliteBenefits : benefits).map((benefit) => (
                  <p key={benefit} className="flex items-center gap-3">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#f1c45a] to-[#9b6906] text-[0.7rem] text-black shadow-[0_0_8px_rgba(245,180,0,0.22)]">
                      <FiCheck />
                    </span>
                    {benefit}
                  </p>
                ))}
              </div>

              <motion.a
                whileTap={{ scale: 0.97 }}
                href={createWhatsappLink(item.title)}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-gradient-to-b from-[#f3c34e] to-[#d59600] px-5 py-3 text-base font-black text-black shadow-[0_10px_22px_rgba(213,150,0,0.14)] transition hover:from-white hover:to-[#f3c34e]"
              >
                {item.tier === "helmet" ? "Contact Us" : "Order Now"} <FaWhatsapp className="text-2xl" />
              </motion.a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
