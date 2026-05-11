import React, { useState } from "react";
import { motion, useInView, useAnimationFrame } from "motion/react";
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
  {
    name: "React / Next.js",
    category: "Framework",
    level: 97,
    color: "#61dafb",
    description: "Advanced patterns, RSC, streaming, concurrent features",
  },
  {
    name: "TypeScript",
    category: "Language",
    level: 93,
    color: "#3178c6",
    description: "Type systems, generics, advanced inference patterns",
  },

  // Languages
  {
    name: "Java",
    category: "Language",
    level: 85,
    color: "#f89820",
    description: "OOP principles, backend systems, enterprise applications",
  },
  {
    name: "C#",
    category: "Language",
    level: 83,
    color: "#9b4f96",
    description: ".NET development, backend services, structured applications",
  },
  {
    name: "PHP",
    category: "Language",
    level: 80,
    color: "#777bb4",
    description: "Server-side scripting, dynamic websites, backend logic",
  },

  {
    name: "Motion / GSAP",
    category: "Animation",
    level: 91,
    color: "#c9a96e",
    description: "Complex timelines, scroll-driven, physics-based animations",
  },
  {
    name: "Node.js",
    category: "Backend",
    level: 85,
    color: "#68a063",
    description: "REST APIs, microservices, real-time systems",
  },
  {
    name: "Supabase",
    category: "Backend",
    level: 82,
    color: "#3ecf8e",
    description: "PostgreSQL, authentication, real-time features",
  },
  {
    name: "CSS / Tailwind",
    category: "Styling",
    level: 96,
    color: "#38bdf8",
    description: "Advanced layout, custom properties, animation",
  },
  {
    name: "PostgreSQL",
    category: "Database",
    level: 80,
    color: "#336791",
    description: "Complex queries, indexing, schema design",
  },
  {
    name: "MySQL",
    category: "Database",
    level: 78,
    color: "#00758f",
    description: "Relational databases, query optimization, data modeling",
  },
  {
    name: "Docker / CI/CD",
    category: "DevOps",
    level: 75,
    color: "#2496ed",
    description: "Containerization, pipelines, deployment strategies",
  },

  // Deployment
  {
    name: "Vercel",
    category: "Deployment",
    level: 90,
    color: "#ffffff",
    description: "Production deployment, frontend hosting workflows",
  },
  {
    name: "Netlify",
    category: "Deployment",
    level: 88,
    color: "#00c7b7",
    description: "CI/CD deployment, JAMstack hosting, automation workflows",
  },
  {
    name: "InfinityFree",
    category: "Deployment",
    level: 82,
    color: "#ffcc00",
    description: "Free hosting, PHP hosting, static site deployment",
  },
];

const categories = [
  "All",
  "Framework",
  "Language",
  "Animation",
  "Backend",
  "Styling",
  "Database",
  "DevOps",
  "Deployment",
];

function SkillBar({
  skill,
  index,
  isActive,
}: {
  skill: Skill;
  index: number;
  isActive: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      className="relative group"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.07,
        duration: 0.6,
        ease: [0.76, 0, 0.24, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor-hover
    >
      <motion.div
        className="relative p-6 border cursor-none overflow-hidden"
        animate={{
          borderColor: hovered
            ? "rgba(201,169,110,0.35)"
            : "rgba(240,236,228,0.07)",
          backgroundColor: hovered
            ? "rgba(201,169,110,0.04)"
            : "rgba(14,14,14,0.6)",
        }}
        transition={{ duration: 0.25 }}
      >
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            background: `radial-gradient(circle at 20% 50%, ${skill.color}10 0%, transparent 60%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p
                className="text-[#f0ece4]/80 mb-1"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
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

          <div className="relative h-px bg-[#f0ece4]/08 overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full"
              style={{ backgroundColor: skill.color }}
              initial={{ width: 0 }}
              animate={isInView ? { width: `${skill.level}%` } : {}}
              transition={{
                delay: index * 0.07 + 0.3,
                duration: 1.2,
              }}
            />
          </div>

          <motion.p
            className="mt-4 text-[#f0ece4]/35"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "11px",
              lineHeight: 1.6,
            }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 5 }}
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

  {
    /* SKILL CAROUSEL (TRUE SEAMLESS + GPU + HOVER SPEED CONTROL) */
  }
  const marqueeItems = [
    "React",
    "TypeScript",
    "Java",
    "C#",
    "PHP",
    "Node.js",
    "Vercel",
    "Netlify",
    "Railway",
    "Supabase",
    "InfinityFree",
    "Docker",
    "PostgreSQL",
  ];

  const marqueeRef = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const [hovered, setHovered] = useState(false);
  const speed = hovered ? 0.3 : 1;

  useAnimationFrame((t, delta) => {
    if (!marqueeRef.current) return;

    position.current -= delta * 0.05 * speed;

    const width = marqueeRef.current.scrollWidth / 2;

    // seamless reset (no jump)
    if (Math.abs(position.current) >= width) {
      position.current = 0;
    }

    marqueeRef.current.style.transform = `translate3d(${position.current}px, 0, 0)`;
  });

  return (
    <section
      id="skills"
      className="relative py-40 px-6 md:px-16 lg:px-24 overflow-hidden"
      style={{ backgroundColor: "#070707" }}
    >
      {/* HEADER RESTORED */}
      <div className="max-w-7xl mx-auto">
        <ScrollReveal direction="left">
          <div className="flex items-center gap-4 mb-8">
            <span
              className="text-[#c9a96e]/40 tracking-[0.4em] uppercase"
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "10px",
              }}
            >
              02 / Skills
            </span>
            <div className="flex-1 h-px bg-linear-to-r from-[#c9a96e]/20 to-transparent max-w-32" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="text-[#f0ece4] mb-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(38px, 5vw, 62px)",
              fontWeight: 300,
            }}
          >
            Tools of the <em className="text-[#c9a96e]">Craft</em>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap gap-3 mb-16">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 border"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  borderColor:
                    activeCategory === cat
                      ? "rgba(201,169,110,0.5)"
                      : "rgba(240,236,228,0.1)",
                  color:
                    activeCategory === cat
                      ? "#c9a96e"
                      : "rgba(240,236,228,0.4)",
                }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {/* GRID */}
        <motion.div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4" layout>
          {filteredSkills.map((skill, i) => (
            <SkillBar
              key={skill.name}
              skill={skill}
              index={i}
              isActive={activeCategory !== "All"}
            />
          ))}
        </motion.div>
        <div
          className="mt-24 overflow-hidden relative"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* edge fade */}
          <div
            className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(to right, #070707, transparent)",
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(to left, #070707, transparent)",
            }}
          />

          {/* track */}
          <div
            ref={marqueeRef}
            className="flex gap-10 whitespace-nowrap will-change-transform"
            style={{ transform: "translate3d(0,0,0)" }}
          >
            {[...marqueeItems, ...marqueeItems].map((t, i) => (
              <span
                key={i}
                className="text-[#f0ece4]/10 select-none"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "42px",
                  fontWeight: 300,
                }}
              >
                {t}
                <span className="mx-6 text-[#c9a96e]/20">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
