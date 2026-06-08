import { motion } from "framer-motion";
import { userProfile } from "../data/mockData";

export default function AppHeader() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-40 px-4 pt-5 pb-3"
    >
      <div className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/70 px-4 py-3 shadow-lg shadow-[#ADD8E6]/20 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative"
          >
            <div className="h-11 w-11 overflow-hidden rounded-full ring-2 ring-[#98FF98] ring-offset-2">
              <img
                src={userProfile.avatar}
                alt="Avatar"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#66BB6A] text-[8px] text-white">
              ✓
            </span>
          </motion.div>
          <div>
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xs font-medium text-[#7B8FA1]"
            >
              {userProfile.greeting}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg font-bold text-[#2C3E50]"
            >
              {userProfile.name} 👋
            </motion.h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#98FF98] to-[#66BB6A] px-3 py-1.5 text-xs font-semibold text-[#1B5E20] shadow-md"
          >
            <span>🔥</span>
            <span>{userProfile.streak} jours</span>
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E6E6FA] text-sm shadow-sm"
            aria-label="Notifications"
          >
            🔔
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
