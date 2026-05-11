import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const steps = [10, 25, 40, 60, 75, 88, 100];
    let i = 0;
    const tick = () => {
      if (i < steps.length) {
        setProgress(steps[i]);
        i++;
        setTimeout(tick, 150 + Math.random() * 200);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 800);
        }, 400);
      }
    };
    setTimeout(tick, 300);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-99999 flex flex-col items-center justify-center"
          style={{ backgroundColor: "#050505" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Animated logo mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="mb-16 flex flex-col items-center gap-4"
          >
            <div className="relative w-16 h-16">
              <motion.div
                className="absolute inset-0 rounded-full border border-[#c9a96e]/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border border-[#c9a96e]/60"
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-[30%] rounded-full bg-[#c9a96e]" />
            </div>

            <motion.p
              className="text-[#f0ece4]/40 tracking-[0.4em] uppercase"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "11px",
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Portfolio Loading
            </motion.p>
          </motion.div>

          {/* Progress bar */}
          <div className="relative w-48">
            <div className="h-px bg-[#f0ece4]/10 w-full" />
            <motion.div
              className="absolute top-0 left-0 h-px bg-[#c9a96e]"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
            <motion.p
              className="mt-4 text-center text-[#f0ece4]/30"
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.1em",
              }}
              key={progress}
            >
              {String(progress).padStart(3, "0")}%
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
