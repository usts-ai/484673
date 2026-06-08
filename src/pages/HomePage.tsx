import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedBackground from "../components/AnimatedBackground";
import AppHeader from "../components/AppHeader";
import DailyCheckIn from "../components/DailyCheckIn";
import EmotionCalendar from "../components/EmotionCalendar";
import QuickActions from "../components/QuickActions";
import ResourceMenu from "../components/ResourceMenu";
import EmergencyFab from "../components/EmergencyFab";
import BottomNav from "../components/BottomNav";
import AppFooter from "../components/AppFooter";

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -40]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.6]);

  return (
    <div className="flex min-h-screen items-start justify-center bg-[#F5F5F5]">
      <div className="relative w-full max-w-md overflow-hidden bg-[#F5F5F5] shadow-2xl sm:my-4 sm:min-h-[90vh] sm:rounded-[2.5rem] sm:border-[6px] sm:border-[#2C3E50]/10">
        <div className="absolute left-1/2 top-0 z-50 hidden h-7 w-32 -translate-x-1/2 rounded-b-2xl bg-[#2C3E50]/10 sm:block" />

        <AnimatedBackground />

        <div
          ref={containerRef}
          className="relative z-10 h-screen overflow-y-auto overflow-x-hidden scroll-smooth sm:h-[calc(90vh-12px)]"
        >
          <AppHeader />

          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="px-4 pb-2 pt-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative overflow-hidden rounded-3xl"
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop"
                alt="Étudiants"
                className="h-36 w-full object-cover sm:h-44"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E50]/80 via-[#2C3E50]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-xs font-medium text-[#98FF98]"
                >
                  Espace personnel sécurisé
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-xl font-bold text-white sm:text-2xl"
                >
                  Prends soin de ta santé mentale
                </motion.h2>
              </div>
            </motion.div>
          </motion.div>

          <div className="space-y-6 py-4">
            <DailyCheckIn />
            <EmotionCalendar />
            <QuickActions />
            <ResourceMenu />
            <AppFooter />
          </div>
        </div>

        <EmergencyFab />
        <BottomNav />
      </div>
    </div>
  );
}
