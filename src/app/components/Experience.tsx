import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { ScrollReveal } from "./ScrollReveal";

interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  highlights: string[];
  type: "full-time" | "contract" | "freelance";
}

const experiences: ExperienceItem[] = [
  {
    period: "2023 — Present",
    role: "Senior Frontend Engineer",
    company: "Vercel",
    location: "Remote",
    description:
      "Leading frontend architecture for next-generation developer tools. Building performant, accessible, and beautiful interfaces used by millions of developers globally.",
    highlights: [
      "Architected a real-time collaboration layer serving 2M+ users",
      "Built and maintained a design system with 80+ components",
      "Reduced core bundle size by 38% through advanced code splitting",
    ],
    type: "full-time",
  },
  {
    period: "2021 — 2023",
    role: "Frontend Lead",
    company: "Linear",
    location: "San Francisco, CA",
    description:
      "Joined as the 4th engineer and helped grow the product from beta to 50,000+ companies. Owned all frontend infrastructure, animations, and performance optimization.",
    highlights: [
      "Reduced initial load time from 4.2s to 0.9s",
      "Shipped the first keyboard-driven command palette",
      "Led the 2.0 design system rebuild from scratch",
    ],
    type: "full-time",
  },
  {
    period: "2020 — 2021",
    role: "Creative Developer",
    company: "Fantasy Interactive",
    location: "New York, NY",
    description:
      "Created award-winning interactive experiences for clients including Apple, Nike, and CNN. Focus on WebGL, Three.js, and cinematic web storytelling.",
    highlights: [
      "Won FWA Site of the Day 3 times in one year",
      "Built a WebGL-powered product configurator for Nike",
      "Created Apple's WWDC interactive keynote experience",
    ],
    type: "contract",
  },
  {
    period: "2018 — 2020",
    role: "UI Engineer",
    company: "Stripe",
    location: "San Francisco, CA",
    description:
      "Built core components of Stripe's dashboard and checkout experience. Contributed to the Stripe Elements library and internal design system.",
    highlights: [
      "Contributed to Stripe Elements library",
      "Built the first version of Stripe's dark mode",
      "Improved checkout conversion by 12% through UX optimization",
    ],
    type: "full-time",
  },
];

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const typeLabel = {
    "full-time": "Full-Time",
    contract: "Contract",
    freelance: "Freelance",
  }[item.type];

  const typeColor = {
    "full-time": "#c9a96e",
    contract: "#7eb8c9",
    freelance: "#a9c96e",
  }[item.type];

  return (
    <motion.div
      ref={ref}
      className="relative grid lg:grid-cols-[200px_1fr] gap-8 lg:gap-16 pb-16"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Timeline connector */}
      <div className="absolute left-0 lg:left-[200px] top-2 bottom-0 w-px pointer-events-none hidden lg:block">
        <motion.div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#c9a96e]/40 to-transparent"
          initial={{ height: 0 }}
          animate={isInView ? { height: "100%" } : { height: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        />
      </div>

      {/* Left — period */}
      <div className="lg:text-right pt-1">
        <motion.p
          className="text-[#c9a96e]/60 mb-2"
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "11px",
            letterSpacing: "0.1em",
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          {item.period}
        </motion.p>
        <motion.span
          className="inline-block px-2.5 py-1 border"
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "8px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: typeColor,
            borderColor: `${typeColor}30`,
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {typeLabel}
        </motion.span>
      </div>

      {/* Right — content */}
      <div className="relative">
        {/* Timeline dot */}
        <motion.div
          className="absolute -left-[68px] top-2 hidden lg:block"
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ delay: 0.1, duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="relative w-4 h-4 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#c9a96e]" />
            <div className="absolute inset-0 rounded-full border border-[#c9a96e]/30" />
          </div>
        </motion.div>

        <motion.div
          className="group p-8 border border-[#f0ece4]/06 hover:border-[#c9a96e]/15 transition-colors duration-400 bg-[#080808]/50 hover:bg-[#0c0c0c]/80"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Role + Company */}
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-4">
            <h3
              className="text-[#f0ece4]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "28px",
                fontWeight: 300,
                lineHeight: 1,
                letterSpacing: "-0.01em",
              }}
            >
              {item.role}
            </h3>
            <span
              className="text-[#c9a96e]/70"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "13px",
                letterSpacing: "0.05em",
              }}
            >
              @ {item.company}
            </span>
          </div>

          {/* Location */}
          <p
            className="text-[#f0ece4]/25 mb-5"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.15em",
            }}
          >
            {item.location}
          </p>

          {/* Description */}
          <p
            className="text-[#f0ece4]/40 mb-6"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "13px",
              lineHeight: 1.8,
            }}
          >
            {item.description}
          </p>

          {/* Highlights */}
          <div className="space-y-2.5">
            {item.highlights.map((h, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
              >
                <span
                  className="mt-[7px] w-3 h-px flex-shrink-0"
                  style={{ backgroundColor: typeColor, opacity: 0.5 }}
                />
                <span
                  className="text-[#f0ece4]/35"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "12px",
                    lineHeight: 1.6,
                  }}
                >
                  {h}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-40 px-6 md:px-16 lg:px-24 overflow-hidden"
      style={{ backgroundColor: "#070707" }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/15 to-transparent" />

      {/* Background accent */}
      <div
        className="absolute top-0 left-0 w-1/3 h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 0% 50%, rgba(201,169,110,0.025) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        <ScrollReveal direction="left">
          <div className="flex items-center gap-4 mb-8">
            <span
              className="text-[#c9a96e]/40 tracking-[0.4em] uppercase"
              style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px" }}
            >
              04 / Journey
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-[#c9a96e]/20 to-transparent max-w-32" />
          </div>
        </ScrollReveal>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-24">
          <ScrollReveal delay={0.1}>
            <h2
              className="text-[#f0ece4]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(38px, 5vw, 62px)",
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
              }}
            >
              Career{" "}
              <em className="text-[#c9a96e]">timeline</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="text-[#f0ece4]/30 max-w-xs"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "13px",
                lineHeight: 1.8,
              }}
            >
              8 years of building products that matter — from startups to industry leaders.
            </p>
          </ScrollReveal>
        </div>

        {/* Timeline */}
        <div>
          {experiences.map((exp, i) => (
            <ExperienceCard key={i} item={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
