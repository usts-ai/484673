import { motion } from "framer-motion";
import { quickActions } from "../data/mockData";

export default function QuickActions() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="px-4"
    >
      <h2 className="mb-3 text-lg font-bold text-[#2C3E50]">Accès rapide</h2>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {quickActions.map((action, i) => (
          <motion.button
            key={action.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6, scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            className="flex flex-col items-center gap-2 rounded-2xl p-3 shadow-md transition-shadow hover:shadow-lg"
            style={{ backgroundColor: action.color }}
          >
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              className="text-2xl sm:text-3xl"
            >
              {action.emoji}
            </motion.span>
            <span className="text-[10px] font-semibold text-[#2C3E50] sm:text-xs">
              {action.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.section>
  );
}
