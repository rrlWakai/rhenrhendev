import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { ScrollReveal } from "./ScrollReveal";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "40+", label: "Projects Shipped" },
  { value: "15+", label: "Happy Clients" },
  { value: "∞", label: "Lines of Code" },
];

const traits = [
  "Frontend Architecture",
  "Motion Design",
  "UI/UX Engineering",
  "Performance Optimization",
  "Design Systems",
  "Creative Direction",
];

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(imageRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const textY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-40 px-6 md:px-16 lg:px-24 overflow-hidden"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(201,169,110,0.03) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <ScrollReveal direction="left" delay={0.1}>
          <div className="flex items-center gap-4 mb-20">
            <span
              className="text-[#c9a96e]/40 tracking-[0.4em] uppercase"
              style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px" }}
            >
              01 / About
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-[#c9a96e]/20 to-transparent max-w-32" />
          </div>
        </ScrollReveal>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          {/* Left — Image composition */}
          <div ref={imageRef} className="relative">
            {/* Main image */}
            <motion.div
              className="relative z-10"
              style={{ y: imageY }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            >
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "3/4", maxHeight: 520 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1759661881353-5b9cc55e1cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                  alt="Developer workspace"
                  className="w-full h-full object-cover"
                  style={{ filter: "grayscale(20%) contrast(1.05)" }}
                />
                {/* Image overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 40%, rgba(5,5,5,0.7) 100%)",
                  }}
                />
              </div>

              {/* Decorative border offset */}
              <div
                className="absolute -bottom-4 -right-4 w-full h-full border border-[#c9a96e]/15 pointer-events-none"
                style={{ zIndex: -1 }}
              />
            </motion.div>

            {/* Floating stats card */}
            <motion.div
              className="absolute -right-8 top-16 z-20 bg-[#0e0e0e] border border-[#c9a96e]/20 p-6 backdrop-blur-md"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="grid grid-cols-2 gap-5">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p
                      className="text-[#c9a96e]"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "32px",
                        fontWeight: 300,
                        lineHeight: 1,
                      }}
                    >
                      {stat.value}
                    </p>
                    <p
                      className="mt-1 text-[#f0ece4]/35"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "9px",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                      }}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Availability badge */}
            <motion.div
              className="absolute -left-4 bottom-16 z-20 flex items-center gap-3 px-5 py-3 bg-[#0e0e0e] border border-[#f0ece4]/10"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-emerald-400"
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span
                className="text-[#f0ece4]/60"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                }}
              >
                Available for work
              </span>
            </motion.div>
          </div>

          {/* Right — Text content */}
          <motion.div style={{ y: textY }}>
            <ScrollReveal delay={0.2}>
              <h2
                className="text-[#f0ece4] mb-6"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(38px, 5vw, 62px)",
                  fontWeight: 300,
                  lineHeight: 1.15,
                  letterSpacing: "-0.01em",
                }}
              >
                Designing at the speed of{" "}
                <em className="text-[#c9a96e]">thought</em>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p
                className="text-[#f0ece4]/45 mb-6"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "15px",
                  lineHeight: 1.85,
                }}
              >
                I'm a frontend developer with a passion for creating digital experiences
                that are not just functional — they're memorable. Based in New York, I've
                spent the past 5 years bridging the gap between beautiful design and
                bulletproof engineering.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <p
                className="text-[#f0ece4]/35 mb-12"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "14px",
                  lineHeight: 1.85,
                }}
              >
                Whether it's a startup's first product or an enterprise platform serving
                millions — I bring the same obsessive attention to detail, performance, and
                craft to every pixel.
              </p>
            </ScrollReveal>

            {/* Traits grid */}
            <ScrollReveal delay={0.5}>
              <div className="grid grid-cols-2 gap-3">
                {traits.map((trait, i) => (
                  <motion.div
                    key={trait}
                    className="group flex items-center gap-3 py-3 border-b border-[#f0ece4]/08 hover:border-[#c9a96e]/30 transition-colors duration-300"
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.07, duration: 0.5 }}
                  >
                    <span className="w-1 h-1 rounded-full bg-[#c9a96e]/50 group-hover:bg-[#c9a96e] transition-colors duration-300" />
                    <span
                      className="text-[#f0ece4]/50 group-hover:text-[#f0ece4]/80 transition-colors duration-300"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "12px",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {trait}
                    </span>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
