import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { resources, resourceCategories } from "../data/mockData";

export default function ResourceMenu() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered =
    activeCategory === "Tous"
      ? resources
      : resources.filter((r) => r.category === activeCategory);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="px-4"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#2C3E50]">Ressources</h2>
        <motion.span
          whileHover={{ scale: 1.05 }}
          className="cursor-pointer text-xs font-semibold text-[#66BB6A]"
        >
          Explorer →
        </motion.span>
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {resourceCategories.map((cat) => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              activeCategory === cat
                ? "bg-[#2C3E50] text-white shadow-md"
                : "bg-white/80 text-[#5A6A7A] hover:bg-[#E6E6FA]"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((resource, i) => (
            <motion.div
              key={resource.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.01 }}
              onClick={() =>
                setExpandedId(expandedId === resource.id ? null : resource.id)
              }
              className="cursor-pointer overflow-hidden rounded-2xl bg-white/80 shadow-md backdrop-blur-sm transition-shadow hover:shadow-xl"
            >
              <div className="flex gap-3 p-3">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24">
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{ backgroundColor: resource.color }}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center">
                  <span
                    className="mb-1 w-fit rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                    style={{ backgroundColor: resource.color, color: "#2C3E50" }}
                  >
                    {resource.category}
                  </span>
                  <h3 className="text-sm font-bold text-[#2C3E50] sm:text-base">
                    {resource.title}
                  </h3>
                  <p className="text-xs text-[#7B8FA1]">{resource.description}</p>
                </div>
                <motion.span
                  animate={{ rotate: expandedId === resource.id ? 180 : 0 }}
                  className="flex items-center text-[#9EABB8]"
                >
                  ▼
                </motion.span>
              </div>

              <AnimatePresence>
                {expandedId === resource.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[#F0F0F0] px-4 py-3">
                      <p className="mb-2 text-xs text-[#5A6A7A]">
                        Articles, vidéos et exercices pratiques pour t&apos;aider au quotidien.
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full rounded-xl bg-gradient-to-r from-[#ADD8E6] to-[#98FF98] py-2 text-xs font-bold text-[#2C3E50]"
                      >
                        Découvrir le contenu
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
