import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { dailyQuestion, moodEmojis, moodLabels, type MoodLevel } from "../data/mockData";

export default function DailyCheckIn() {
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const moods: MoodLevel[] = [1, 2, 3, 4, 5];

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="px-4"
    >
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#ADD8E6] via-[#E6E6FA] to-[#98FF98] p-[1px] shadow-xl shadow-[#ADD8E6]/30">
        <div className="rounded-3xl bg-white/90 p-5 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-2">
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="text-2xl"
            >
              ✨
            </motion.span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7B8FA1]">
                Question du jour
              </p>
              <h2 className="text-base font-bold text-[#2C3E50]">
                {dailyQuestion.question}
              </h2>
            </div>
          </div>

          <div className="mb-4 flex justify-between gap-1">
            {moods.map((mood) => (
              <motion.button
                key={mood}
                whileHover={{ scale: 1.15, y: -4 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedMood(mood)}
                className={`flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 transition-all ${
                  selectedMood === mood
                    ? "bg-[#98FF98]/40 shadow-inner ring-2 ring-[#66BB6A]"
                    : "hover:bg-[#F5F5F5]"
                }`}
              >
                <span className="text-2xl sm:text-3xl">{moodEmojis[mood]}</span>
                <span className="hidden text-[10px] font-medium text-[#5A6A7A] sm:block">
                  {moodLabels[mood]}
                </span>
              </motion.button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {dailyQuestion.options.map((option) => (
              <motion.button
                key={option}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedOption(option)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  selectedOption === option
                    ? "bg-[#ADD8E6] text-[#1565C0] shadow-md"
                    : "bg-[#F5F5F5] text-[#5A6A7A] hover:bg-[#E6E6FA]"
                }`}
              >
                {option}
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {selectedMood && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 overflow-hidden"
              >
                <div className="rounded-2xl bg-gradient-to-r from-[#98FF98]/30 to-[#ADD8E6]/30 px-4 py-3 text-center text-sm font-medium text-[#2C3E50]">
                  Merci pour ton partage ! Chaque émotion compte 💚
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
