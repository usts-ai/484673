import { motion } from "framer-motion";
import { weekMoods, moodEmojis, moodColors, moodTrend } from "../data/mockData";

function MoodChart() {
  const max = 5;
  const width = 100;
  const height = 50;
  const points = moodTrend
    .map((v, i) => {
      const x = (i / (moodTrend.length - 1)) * width;
      const y = height - (v / max) * height;
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-16 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#98FF98" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ADD8E6" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <motion.polygon
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        points={areaPoints}
        fill="url(#chartGrad)"
      />
      <motion.polyline
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        points={points}
        fill="none"
        stroke="#66BB6A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {moodTrend.map((v, i) => {
        const x = (i / (moodTrend.length - 1)) * width;
        const y = height - (v / max) * height;
        return (
          <motion.circle
            key={i}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * i }}
            cx={x}
            cy={y}
            r="2.5"
            fill="#66BB6A"
          />
        );
      })}
    </svg>
  );
}

export default function EmotionCalendar() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="px-4"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#2C3E50]">Calendrier des émotions</h2>
        <motion.span
          whileHover={{ scale: 1.05 }}
          className="cursor-pointer text-xs font-semibold text-[#66BB6A]"
        >
          Voir tout →
        </motion.span>
      </div>

      <div className="rounded-3xl bg-white/80 p-4 shadow-lg shadow-[#E6E6FA]/50 backdrop-blur-sm">
        <div className="mb-4 flex justify-between gap-1">
          {weekMoods.map((day, i) => (
            <motion.div
              key={day.shortDay}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <span
                className={`text-[10px] font-semibold sm:text-xs ${
                  day.isToday ? "text-[#66BB6A]" : "text-[#9EABB8]"
                }`}
              >
                {day.shortDay}
              </span>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={`flex h-10 w-10 items-center justify-center rounded-2xl text-lg sm:h-12 sm:w-12 sm:text-xl ${
                  day.isToday
                    ? "bg-gradient-to-br from-[#98FF98] to-[#66BB6A] shadow-lg shadow-[#98FF98]/40 ring-2 ring-[#66BB6A] ring-offset-1"
                    : day.mood
                    ? "bg-[#F5F5F5]"
                    : "border-2 border-dashed border-[#E0E0E0] bg-transparent"
                }`}
              >
                {day.mood ? (
                  <span>{moodEmojis[day.mood]}</span>
                ) : (
                  <span className="text-xs text-[#BDBDBD]">+</span>
                )}
              </motion.div>
              {day.mood && (
                <div
                  className="h-1 w-6 rounded-full"
                  style={{ backgroundColor: moodColors[day.mood] }}
                />
              )}
            </motion.div>
          ))}
        </div>

        <div className="border-t border-[#F0F0F0] pt-3">
          <p className="mb-2 text-xs font-medium text-[#9EABB8]">Tendance sur 7 jours</p>
          <MoodChart />
        </div>
      </div>
    </motion.section>
  );
}
