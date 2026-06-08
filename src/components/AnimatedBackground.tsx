import { motion } from "framer-motion";

const orbs = [
  { size: 280, x: "-10%", y: "-5%", color: "#98FF98", delay: 0 },
  { size: 200, x: "70%", y: "10%", color: "#ADD8E6", delay: 1 },
  { size: 160, x: "20%", y: "60%", color: "#E6E6FA", delay: 2 },
  { size: 120, x: "80%", y: "70%", color: "#C8E6C9", delay: 0.5 },
];

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-40 blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 15, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.delay,
          }}
        />
      ))}
    </div>
  );
}
