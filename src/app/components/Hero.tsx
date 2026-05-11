import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "motion/react";
import { ArrowDown } from "lucide-react";

const techStack = [
  { label: "React", x: "8%", y: "22%", delay: 1.2 },
  { label: "TypeScript", x: "82%", y: "18%", delay: 1.4 },
  { label: "Node.js", x: "6%", y: "68%", delay: 1.6 },
  { label: "TailwindCSS", x: "78%", y: "72%", delay: 1.3 },
  { label: "Next.js", x: "90%", y: "45%", delay: 1.5 },
  { label: "POSTGRESQL", x: "2%", y: "45%", delay: 1.7 },
];

function FloatingTechPill({
  label,
  x,
  y,
  delay,
}: {
  label: string;
  x: string;
  y: string;
  delay: number;
}) {
  return (
    <motion.div
      className="absolute hidden lg:flex items-center gap-2 px-4 py-2 border border-[#c9a96e]/20 bg-[#0a0a0a]/60 backdrop-blur-md"
      style={{
        left: x,
        top: y,
        fontFamily: "'Space Mono', monospace",
        fontSize: "10px",
        letterSpacing: "0.15em",
        color: "#c9a96e",
      }}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
    >
      <span className="w-1 h-1 rounded-full bg-[#c9a96e]" />
      {label}
    </motion.div>
  );
}

const titleWords = ["CREATIVE", "WEB", "DEVELOPER"];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, -120]);
  const y2 = useTransform(scrollY, [0, 600], [0, -60]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.94]);

  const glowX = useSpring(mouseX, { damping: 30, stiffness: 100 });
  const glowY = useSpring(mouseY, { damping: 30, stiffness: 100 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Mouse glow effect */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      {/* Background geometric lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-1/2 w-px bg-linear-to-b from-transparent via-[#c9a96e]/20 to-transparent"
          style={{ height: "100%", translateX: "-50%" }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
        />
        <motion.div
          className="absolute top-1/2 left-0 h-px bg-linear-to-r from-transparent via-[#c9a96e]/10 to-transparent"
          style={{ width: "100%", translateY: "-50%" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.7, ease: [0.76, 0, 0.24, 1] }}
        />

        {/* Ambient orbs */}
        <motion.div
          className="absolute -top-40 -left-40 rounded-full blur-[120px]"
          style={{
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle, rgba(201,169,110,0.06) 0%, transparent 70%)",
          }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-60 -right-40 rounded-full blur-[120px]"
          style={{
            width: 600,
            height: 600,
            background:
              "radial-gradient(circle, rgba(60,60,120,0.08) 0%, transparent 70%)",
          }}
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating tech stack pills */}
      {techStack.map((tech) => (
        <FloatingTechPill key={tech.label} {...tech} />
      ))}

      {/* Main content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6"
        style={{ y: y1, opacity, scale }}
      >
        {/* Pre-title */}
        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="w-12 h-px bg-[#c9a96e]/50" />
          <span
            className="text-[#c9a96e] tracking-[0.35em] uppercase"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "11px",
            }}
          >
            Portfolio 2026
          </span>
          <div className="w-12 h-px bg-[#c9a96e]/50" />
        </motion.div>

        {/* Main title */}
        <div className="overflow-hidden mb-2">
          {titleWords.map((word, i) => (
            <div key={word} className="overflow-hidden inline-block mr-5">
              <motion.span
                className="inline-block"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(52px, 10vw, 130px)",
                  fontWeight: 300,
                  letterSpacing: "-0.02em",
                  color: i === 1 ? "transparent" : "#f0ece4",
                  WebkitTextStroke:
                    i === 1 ? "1px rgba(201,169,110,0.7)" : "none",
                  lineHeight: 1,
                }}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{
                  delay: 0.9 + i * 0.12,
                  duration: 0.9,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                {word}
              </motion.span>
            </div>
          ))}
        </div>

        {/* Sub description */}
        <motion.p
          className="mt-8 max-w-lg text-[#f0ece4]/40"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "15px",
            lineHeight: 1.8,
            letterSpacing: "0.03em",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          I craft immersive digital experiences at the intersection of design
          and engineering — building products that feel as good as they perform.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-12 flex items-center gap-6 flex-wrap justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <button
            onClick={() =>
              document
                .querySelector("#projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group relative px-8 py-4 bg-[#c9a96e] text-[#050505] overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,169,110,0.3)]"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              cursor: "none",
            }}
            data-cursor-hover
          >
            <span className="relative z-10">View My Work</span>
            <motion.div
              className="absolute inset-0 bg-[#e8c87e]"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
            />
          </button>

          <button
            onClick={scrollToAbout}
            className="group flex items-center gap-3 px-8 py-4 border border-[#f0ece4]/15 text-[#f0ece4]/60 hover:text-[#f0ece4] hover:border-[#f0ece4]/30 transition-all duration-300"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "12px",
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              cursor: "none",
            }}
            data-cursor-hover
          >
            About Me
            <span className="w-1.5 h-1.5 rounded-full bg-current group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{ y: y2 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.button
          onClick={scrollToAbout}
          className="flex flex-col items-center gap-2 group"
          style={{ background: "none", border: "none", cursor: "none" }}
          data-cursor-hover
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span
            className="text-[#f0ece4]/25 tracking-[0.3em] uppercase"
            style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px" }}
          >
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-[#c9a96e]/50 to-transparent" />
        </motion.button>
      </motion.div>

      {/* Bottom edge decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/20 to-transparent" />
    </section>
  );
}
