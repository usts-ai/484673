import { motion } from "framer-motion";

const socialLinks = [
  { label: "Instagram", emoji: "📸" },
  { label: "TikTok", emoji: "🎵" },
  { label: "YouTube", emoji: "▶️" },
];

const footerLinks = [
  "Mentions légales",
  "Confidentialité",
  "CGU",
  "Contact",
];

export default function AppFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="mt-6 px-4 pb-32"
    >
      <div className="rounded-3xl bg-gradient-to-br from-[#2C3E50] to-[#1A252F] p-6 text-white shadow-xl">
        <div className="mb-4 flex items-center gap-2">
          <motion.span
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-2xl"
          >
            🌿
          </motion.span>
          <div>
            <p className="text-sm font-bold">MindLycée</p>
            <p className="text-xs text-white/60">Ton bien-être, notre priorité</p>
          </div>
        </div>

        <div className="mb-4 flex gap-3">
          {socialLinks.map((link, i) => (
            <motion.button
              key={link.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg backdrop-blur-sm transition-colors hover:bg-[#98FF98]/30"
              aria-label={link.label}
            >
              {link.emoji}
            </motion.button>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {footerLinks.map((link) => (
            <motion.span
              key={link}
              whileHover={{ color: "#98FF98", x: 2 }}
              className="cursor-pointer text-xs text-white/50 transition-colors"
            >
              {link}
            </motion.span>
          ))}
        </div>

        <p className="mt-4 text-[10px] text-white/30">
          © 2026 MindLycée · Données protégées RGPD · Espace sécurisé
        </p>
      </div>
    </motion.footer>
  );
}
