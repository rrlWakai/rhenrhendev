import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { ArrowUpRight, Sparkles, Code2, CalendarRange } from "lucide-react";

import { ScrollReveal } from "./ScrollReveal";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const stats = [
  { value: "5+", label: "Booking Systems Built" },
  { value: "8", label: "Projects Delivered" },
  { value: "3+", label: "Business Clients" },
  { value: "99%", label: "Client Satisfaction" },
];

const traits = [
  "Booking Systems",
  "Full-Stack Development",
  "Luxury UI/UX",
  "Motion Engineering",
  "Admin Dashboards",
  "Reservation Workflow",
];

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(imageRef, {
    once: true,
    margin: "-120px",
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const textY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-40 px-6 md:px-14 lg:px-24"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-32 right-0 w-600px h-600px rounded-full"
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.18, 0.28, 0.18],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background:
              "radial-gradient(circle, rgba(201,169,110,0.12) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Label */}
        <ScrollReveal direction="left" delay={0.1}>
          <div className="flex items-center gap-4 mb-20">
            <span
              className="text-[#c9a96e]/50 uppercase tracking-[0.45em]"
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "10px",
              }}
            >
              01 / About Me
            </span>

            <div className="h-px flex-1 max-w-36 bg-linear-to-r from-[#c9a96e]/30 to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-24 items-center">
          {/* LEFT SIDE */}
          <div ref={imageRef} className="relative">
            {/* Main image */}
            <motion.div
              style={{ y: imageY }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 1.1,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="relative z-10"
            >
              <div
                className="relative overflow-hidden rounded-[28px]"
                style={{ aspectRatio: "3/4", maxHeight: 620 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                  alt="Developer workspace"
                  className="w-full h-full object-cover"
                  style={{
                    filter: "grayscale(15%) contrast(1.05)",
                  }}
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(5,5,5,0.8) 100%)",
                  }}
                />
              </div>

              {/* Border glow */}
              <div className="absolute inset-0 rounded-[28px] border border-[#c9a96e]/15" />

              <div
                className="absolute -inset-5 rounded-32px"
                style={{
                  background:
                    "radial-gradient(circle, rgba(201,169,110,0.08), transparent 70%)",
                  zIndex: -1,
                  filter: "blur(40px)",
                }}
              />
            </motion.div>

            {/* Floating experience card */}
            <motion.div
              className="absolute -right-8 top-16 z-20"
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: 0.4,
                duration: 0.9,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              <div className="backdrop-blur-xl bg-[#0d0d0d]/90 border border-[#c9a96e]/20 p-6 rounded-3xl shadow-2xl">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <p
                        className="text-[#c9a96e]"
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: "34px",
                          lineHeight: 1,
                          fontWeight: 300,
                        }}
                      >
                        {stat.value}
                      </p>

                      <p
                        className="mt-2 text-[#f0ece4]/40 uppercase"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: "10px",
                          letterSpacing: "0.12em",
                        }}
                      >
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Availability */}
            <motion.div
              className="absolute -left-5 bottom-14 z-20"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: 0.6,
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              <div className="flex items-center gap-3 px-5 py-4 rounded-2xl border border-white/10 bg-[#0d0d0d]/90 backdrop-blur-lg">
                <motion.div
                  className="w-2.5 h-2.5 rounded-full bg-emerald-400"
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />

                <div>
                  <p
                    className="text-[#f0ece4]"
                    style={{
                      fontSize: "12px",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    Available for Projects
                  </p>

                  <p
                    className="text-[#f0ece4]/40"
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    Booking Systems & Luxury Websites
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE */}
          <motion.div style={{ y: textY }}>
            <ScrollReveal delay={0.2}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#c9a96e]/20 bg-[#c9a96e]/5 mb-6">
                <Sparkles size={14} className="text-[#c9a96e]" />

                <span
                  className="text-[#f0ece4]/60"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  Full-Stack Booking System Developer
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <h2
                className="text-[#f0ece4] mb-8"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(42px, 5vw, 72px)",
                  lineHeight: 1.05,
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                }}
              >
                Building booking experiences that feel{" "}
                <span className="text-[#c9a96e] italic">
                  premium & effortless
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <p
                className="text-[#f0ece4]/55 mb-6"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "15px",
                  lineHeight: 1.95,
                }}
              >
                I specialize in designing and developing modern booking systems
                for resorts, villas, and service-based businesses — combining
                luxury aesthetics with scalable full-stack architecture.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <p
                className="text-[#f0ece4]/38 mb-12"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                From reservation workflows and admin dashboards to cinematic
                interfaces and immersive animations — I create digital products
                that elevate both business operations and customer experience.
              </p>
            </ScrollReveal>

            {/* Traits */}
            <ScrollReveal delay={0.6}>
              <div className="grid grid-cols-2 gap-4 mb-12">
                {traits.map((trait, i) => (
                  <motion.div
                    key={trait}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.6 + i * 0.08,
                      duration: 0.5,
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/0.02 p-4 hover:border-[#c9a96e]/20 transition-all duration-500"
                  >
                    <div className="flex items-center gap-3 relative z-10">
                      <div className="w-9 h-9 rounded-xl bg-[#c9a96e]/10 flex items-center justify-center">
                        {i % 3 === 0 ? (
                          <Code2 size={16} className="text-[#c9a96e]" />
                        ) : i % 3 === 1 ? (
                          <CalendarRange size={16} className="text-[#c9a96e]" />
                        ) : (
                          <ArrowUpRight size={16} className="text-[#c9a96e]" />
                        )}
                      </div>

                      <span
                        className="text-[#f0ece4]/70 group-hover:text-white transition-colors duration-300"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: "13px",
                          letterSpacing: "0.03em",
                        }}
                      >
                        {trait}
                      </span>
                    </div>

                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(201,169,110,0.08), transparent)",
                      }}
                    />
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
