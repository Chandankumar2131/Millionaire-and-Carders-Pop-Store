import { motion } from "framer-motion";
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { siteData } from "../data/siteData";

const FloatingButtons = () => {
  const items = [
    { label: "WhatsApp", icon: <FaWhatsapp />, link: `https://wa.me/${siteData.whatsappNumber}`, className: "bg-[#25D366]" },
    { label: "Telegram", icon: <FaTelegramPlane />, link: siteData.telegramLink, className: "bg-[#229ED9]" },
    { label: "Instagram", icon: <FaInstagram />, link: siteData.instagramLink, className: "bg-[#E4405F]" },
  ];

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:right-6">
      {items.map((item, index) => (
        <motion.a
          key={item.label}
          href={item.link}
          target="_blank"
          rel="noreferrer"
          aria-label={item.label}
          title={item.label}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 + index * 0.08 }}
          whileHover={{ scale: 1.1, x: -4 }}
          whileTap={{ scale: 0.95 }}
          className={`grid h-12 w-12 place-items-center rounded-md text-2xl text-white shadow-xl ${item.className}`}
        >
          {item.icon}
        </motion.a>
      ))}
    </div>
  );
};

export default FloatingButtons;
