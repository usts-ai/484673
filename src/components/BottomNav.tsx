import { useState } from "react";
import { motion } from "framer-motion";
import { navItems } from "../data/mockData";

export default function BottomNav() {
  const [active, setActive] = useState("home");

  return (
    <motion.nav
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-4 pt-2"
    >
      <div className="mx-auto flex max-w-md items-center justify-around rounded-2xl border border-white/60 bg-white/80 px-2 py-2 shadow-xl shadow-[#ADD8E6]/20 backdrop-blur-xl">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => setActive(item.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="relative flex flex-1 flex-col items-center gap-0.5 py-1"
            >
              {isActive && (
                <motion.div
                  layoutId="navIndicator"
                  className="absolute -top-1 h-1 w-8 rounded-full bg-gradient-to-r from-[#98FF98] to-[#66BB6A]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <motion.span
                animate={{ scale: isActive ? 1.2 : 1 }}
                className="text-xl"
              >
                {item.emoji}
              </motion.span>
              <span
                className={`text-[10px] font-semibold transition-colors ${
                  isActive ? "text-[#66BB6A]" : "text-[#9EABB8]"
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}
