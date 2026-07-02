import { motion } from "framer-motion";
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiClock, FiHeadphones, FiShield } from "react-icons/fi";
import characterImage from "../assets/bgmi-character.jpeg";
import { siteData } from "../data/siteData";

const contacts = [
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    link: `https://wa.me/${siteData.whatsappNumber}`,
    handle: "+91 9555135741",
    color: "#25D366",
    bg: "rgba(37, 211, 102, 0.12)",
  },
  {
    name: "Telegram",
    icon: <FaTelegramPlane />,
    link: siteData.telegramLink,
    handle: "@MillionairePop",
    color: "#229ED9",
    bg: "rgba(34, 158, 217, 0.12)",
  },
  {
    name: "Instagram",
    icon: <FaInstagram />,
    link: siteData.instagramLink,
    handle: "@igmellionaire",
    color: "#E4405F",
    bg: "rgba(228, 64, 95, 0.12)",
  },
];

const support = [
  { icon: <FiClock />, label: "Quick response" },
  { icon: <FiShield />, label: "Safe delivery" },
  { icon: <FiHeadphones />, label: "Direct owner support" },
];

const Contact = () => {
  return (
    <section id="contact" className="px-4 py-20 md:px-6">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.28fr_0.72fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="contact-info-card relative overflow-hidden rounded-xl p-6 md:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_0.56fr]">
            <div className="p-2 md:p-4">
              <p className="text-xs font-black uppercase tracking-[0.28em] text-[#d69a16]">Connect</p>
              <h2 className="mt-3 max-w-3xl text-4xl font-black uppercase leading-none md:text-6xl">
                Start Your <span className="gold-text">BGMI Order</span>
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/64">
                Pick a package, message directly, and get confirmation from the owner on your preferred platform.
              </p>

              <div className="mt-9 grid gap-3 sm:grid-cols-3">
                {support.map((item) => (
                  <div key={item.label} className="support-chip">
                    <span className="text-xl text-[#d8a21b]">{item.icon}</span>
                    <span className="text-sm font-bold text-white/78">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="character-card relative hidden min-h-[430px] overflow-hidden rounded-lg lg:block">
              <img src={characterImage} alt="BGMI character sitting on chair" className="absolute inset-0 h-full w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-black/12" />
              <div className="absolute bottom-4 left-4 right-4 rounded-md border border-white/10 bg-black/58 p-3 backdrop-blur-md">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#d8a21b]">Elite Service</p>
                <p className="mt-1 text-sm font-bold text-white/78">Premium BGMI popularity support</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.08 }}
          className="contact-social-card rounded-xl p-6 md:p-7"
        >
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-white/45">Contact Us</p>
              <h3 className="mt-2 text-2xl font-black uppercase text-white">Choose Platform</h3>
            </div>
            <FiArrowUpRight className="text-2xl text-white/35" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {contacts.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: 0.12 + index * 0.06 }}
                whileHover={{ y: -5 }}
                className="social-mini-card group"
                style={{ "--platform": item.color, "--platform-bg": item.bg }}
              >
                <span className="social-mini-icon">{item.icon}</span>
                <span className="mt-3 text-sm font-black text-white">{item.name}</span>
                <span className="mt-1 hidden max-w-full truncate text-xs text-white/50 sm:block">{item.handle}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
