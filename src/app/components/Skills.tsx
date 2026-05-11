import React, { useState } from "react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ScrollReveal } from "./ScrollReveal";

interface Skill {
  name: string;
  category: string;
  level: number;
  color: string;
  description: string;
}

const skills: Skill[] = [
  { name: "React / Next.js", category: "Framework", level: 97, color: "#61dafb", description: "Advanced patterns, RSC, streaming, concurrent features" },
  { name: "TypeScript", category: "Language", level: 93, color: "#3178c6", description: "Type systems, generics, advanced inference patterns" },
  { name: "Motion / GSAP", category: "Animation", level: 91, color: "#c9a96e", description: "Complex timelines, scroll-driven, physics-based animations" },
  { name: "Node.js", category: "Backend", level: 85, color: "#68a063", description: "REST/GraphQL APIs, microservices, real-time systems" },
  { name: "Three.js / WebGL", category: "3D / Visual", level: 78, color: "#ff6b35", description: "Shaders, geometries, post-processing, performance" },
  { name: "CSS / Tailwind", category: "Styling", level: 96, color: "#38bdf8", description: "Advanced layout, custom properties, animation" },
  { name: "PostgreSQL", category: "Database", level: 80, color: "#336791", description: "Complex queries, indexing, schema design" },
  { name: "Docker / CI/CD", category: "DevOps", level: 75, color: "#2496ed", description: "Containerization, pipelines, deployment strategies" },
];

const categories = ["All", "Framework", "Language", "Animation", "Backend", "3D / Visual", "Styling", "Database", "DevOps"];

function SkillBar({ skill, index, isActive }: { skill: Skill; index: number; isActive: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      className="relative group"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor-hover
    >
      <motion.div
        className="relative p-6 border cursor-none overflow-hidden"
        animate={{
          borderColor: hovered ? "rgba(201,169,110,0.35)" : "rgba(240,236,228,0.07)",
          backgroundColor: hovered ? "rgba(201,169,110,0.04)" : "rgba(14,14,14,0.6)",
        }}
        transition={{ duration: 0.25 }}
      >
        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            opacity: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          style={{
            background: `radial-gradient(circle at 20% 50%, ${skill.color}10 0%, transparent 60%)`,
          }}
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <p
                className="text-[#f0ece4]/80 mb-1"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  letterSpacing: "0.02em",
                }}
              >
                {skill.name}
              </p>
              <p
                className="text-[#f0ece4]/30"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                {skill.category}
              </p>
            </div>
            <motion.span
              className="text-[#c9a96e]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "28px",
                fontWeight: 300,
                lineHeight: 1,
              }}
              animate={{ opacity: hovered ? 1 : 0.5 }}
            >
              {skill.level}
            </motion.span>
          </div>

          {/* Progress bar */}
          <div className="relative h-px bg-[#f0ece4]/08 overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full"
              style={{ backgroundColor: skill.color }}
              initial={{ width: 0 }}
              animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
              transition={{ delay: index * 0.07 + 0.3, duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            />
            {/* Shimmer */}
            <motion.div
              className="absolute top-0 h-full w-4"
              style={{
                background: `linear-gradient(90deg, transparent, ${skill.color}60, transparent)`,
              }}
              animate={isInView ? { x: [-16, 600] } : {}}
              transition={{ delay: index * 0.07 + 1.5, duration: 0.8, ease: "easeOut" }}
            />
          </div>

          {/* Description on hover */}
          <motion.p
            className="mt-4 text-[#f0ece4]/35"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "11px",
              lineHeight: 1.6,
            }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 5 }}
            transition={{ duration: 0.2 }}
          >
            {skill.description}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative py-40 px-6 md:px-16 lg:px-24 overflow-hidden"
      style={{ backgroundColor: "#070707" }}
    >
      {/* Top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/15 to-transparent" />

      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(201,169,110,0.025) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <ScrollReveal direction="left">
          <div className="flex items-center gap-4 mb-8">
            <span
              className="text-[#c9a96e]/40 tracking-[0.4em] uppercase"
              style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px" }}
            >
              02 / Skills
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-[#c9a96e]/20 to-transparent max-w-32" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="text-[#f0ece4] mb-16"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(38px, 5vw, 62px)",
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}
          >
            Tools of the{" "}
            <em className="text-[#c9a96e]">craft</em>
          </h2>
        </ScrollReveal>

        {/* Category filters */}
        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap gap-3 mb-16">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 border transition-all duration-300"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  cursor: "none",
                  borderColor:
                    activeCategory === cat
                      ? "rgba(201,169,110,0.5)"
                      : "rgba(240,236,228,0.1)",
                  color:
                    activeCategory === cat
                      ? "#c9a96e"
                      : "rgba(240,236,228,0.4)",
                  backgroundColor:
                    activeCategory === cat
                      ? "rgba(201,169,110,0.08)"
                      : "transparent",
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-cursor-hover
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {/* Skills grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
          layout
        >
          {filteredSkills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} isActive={activeCategory !== "All"} />
          ))}
        </motion.div>

        {/* Bottom marquee */}
        <div className="mt-24 overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, #070707, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, #070707, transparent)" }} />
          <motion.div
            className="flex gap-12 items-center whitespace-nowrap"
            animate={{ x: [0, -1200] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(3)].flatMap(() =>
              ["React", "TypeScript", "Next.js", "Node.js", "GraphQL", "WebGL", "Tailwind", "Framer Motion", "PostgreSQL", "Docker", "AWS", "Figma"].map((tech, i) => (
                <span
                  key={`${tech}-${i}`}
                  className="text-[#f0ece4]/12 select-none"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "48px",
                    fontWeight: 300,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {tech}
                  <span className="mx-6 text-[#c9a96e]/20">·</span>
                </span>
              ))
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
