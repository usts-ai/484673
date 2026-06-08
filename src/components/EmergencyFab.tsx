import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { emergencyContacts } from "../data/mockData";

export default function EmergencyFab() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-24 right-4 z-50 sm:bottom-28 sm:right-6">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="mb-3 w-64 overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="bg-gradient-to-r from-[#FF8A80] to-[#FF5252] px-4 py-3">
                <p className="text-sm font-bold text-white">Besoin d&apos;aide ?</p>
                <p className="text-xs text-white/80">Contacts d&apos;urgence disponibles 24h/24</p>
              </div>
              {emergencyContacts.map((contact, i) => (
                <motion.div
                  key={contact.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ backgroundColor: "#FFF3F3" }}
                  className="flex items-center justify-between border-b border-[#F5F5F5] px-4 py-3 last:border-0"
                >
                  <div>
                    <p className="text-sm font-bold text-[#2C3E50]">{contact.name}</p>
                    <p className="text-xs text-[#9EABB8]">{contact.label}</p>
                  </div>
                  <span className="rounded-full bg-[#FFEBEE] px-3 py-1 text-xs font-bold text-[#C62828]">
                    {contact.number}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setOpen(!open)}
          animate={{
            boxShadow: open
              ? "0 8px 30px rgba(255,82,82,0.5)"
              : [
                  "0 4px 20px rgba(255,82,82,0.3)",
                  "0 8px 30px rgba(255,82,82,0.5)",
                  "0 4px 20px rgba(255,82,82,0.3)",
                ],
          }}
          transition={{ duration: 2, repeat: open ? 0 : Infinity }}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5252] to-[#C62828] text-2xl text-white shadow-lg"
          aria-label="Urgence"
        >
          {open ? "✕" : "🆘"}
        </motion.button>
      </div>
    </>
  );
}
