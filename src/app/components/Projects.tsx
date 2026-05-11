import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Project {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  featured: boolean;
  color: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Yuhrum",
    subtitle: "AI-powered Booking Platform",
    category: "Web App",
    year: "2026",
    description:
      "A generative AI platform enabling creators to produce cinematic video content at scale. Built with React, WebGL shaders, and a real-time collaboration layer.",
    tags: ["React", "Paymongo", "Gemini AI", "TypeScript", "ReSend"],
    image:
      "https://images.unsplash.com/photo-1766016642153-4063f568870c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    link: "#",
    featured: true,
    color: "#5e4a8e",
  },
  {
    id: 2,
    title: "Arcane Commerce",
    subtitle: "E-Commerce Experience",
    category: "E-Commerce",
    year: "2026",
    description:
      "A premium e-commerce experience built for a high-end fashion label. Featuring 3D product views, immersive storytelling, and zero-compromise performance.",
    tags: ["PHP", "MySQL", "InfinityFree", "Bootstrap"],
    image:
      "https://images.unsplash.com/photo-1647021038407-fca3bfd3bf0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    link: "#",
    featured: true,
    color: "#8e4a4a",
  },
  {
    id: 3,
    title: "Synapse",
    subtitle: "Enterprise Analytics Dashboard",
    category: "Dashboard",
    year: "2024",
    description:
      "A real-time analytics platform handling 10M+ events per day. Complex data visualizations, customizable dashboards, and a design system built from scratch.",
    tags: ["React", "D3.js", "PostgreSQL", "Node.js", "Docker"],
    image:
      "https://images.unsplash.com/photo-1760902419069-466f6f82c8b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    link: "#",
    featured: false,
    color: "#4a6e8e",
  },
  {
    id: 4,
    title: "Aether OS",
    subtitle: "Developer Productivity Tool",
    category: "Application",
    year: "2023",
    description:
      "An OS-like developer workspace with terminal emulation, file management, and integrated AI assistance. Used by 8,000+ developers globally.",
    tags: ["Electron", "TypeScript", "Node.js", "SQLite", "WASM"],
    image:
      "https://images.unsplash.com/photo-1759661881353-5b9cc55e1cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    link: "#",
    featured: false,
    color: "#4a8e6e",
  },
];

function FeaturedProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState(false);

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className="grid lg:grid-cols-2 gap-0 items-stretch mb-4"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image - alternating side */}
      <div
        className={`relative overflow-hidden ${isEven ? "lg:order-1" : "lg:order-2"}`}
        style={{ minHeight: 480 }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <ImageWithFallback
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            style={{ filter: "grayscale(15%) contrast(1.05)" }}
          />
        </motion.div>
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(${isEven ? "to right" : "to left"}, transparent 50%, rgba(7,7,7,0.95) 100%)`,
          }}
        />
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: hovered ? 0.15 : 0 }}
          transition={{ duration: 0.4 }}
          style={{ backgroundColor: project.color }}
        />

        {/* Category badge */}
        <div className="absolute top-6 left-6">
          <span
            className="px-3 py-1.5 border border-[#f0ece4]/20 text-[#f0ece4]/60 bg-[#050505]/60 backdrop-blur-sm"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "9px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className={`relative flex flex-col justify-center p-10 lg:p-16 border-[#f0ece4]/06 ${isEven ? "lg:order-2 border-l" : "lg:order-1 border-r"}`}
        style={{ backgroundColor: "#080808" }}
      >
        {/* Year */}
        <p
          className="text-[#c9a96e]/50 mb-6"
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "10px",
            letterSpacing: "0.3em",
          }}
        >
          {project.year}
        </p>

        {/* Title */}
        <h3
          className="text-[#f0ece4] mb-2"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(32px, 4vw, 56px)",
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
          }}
        >
          {project.title}
        </h3>
        <p
          className="text-[#c9a96e]/70 mb-6"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "13px",
            letterSpacing: "0.05em",
          }}
        >
          {project.subtitle}
        </p>

        {/* Description */}
        <p
          className="text-[#f0ece4]/40 mb-8"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "14px",
            lineHeight: 1.8,
          }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 border border-[#f0ece4]/10 text-[#f0ece4]/40"
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.15em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-6">
          <motion.a
            href={project.link}
            className="group flex items-center gap-3 text-[#c9a96e] hover:text-[#e8c87e] transition-colors duration-300"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "12px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              cursor: "none",
            }}
            data-cursor-hover
            whileHover={{ x: 4 }}
          >
            View Project
            <motion.span
              animate={{ x: hovered ? 3 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowUpRight size={14} />
            </motion.span>
          </motion.a>
          <motion.a
            href={project.link}
            className="group flex items-center gap-2 text-[#f0ece4]/30 hover:text-[#f0ece4]/60 transition-colors duration-300"
            style={{ cursor: "none" }}
            data-cursor-hover
          >
            <Github size={14} />
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "11px",
                letterSpacing: "0.1em",
              }}
            >
              Source
            </span>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

function SmallProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      className="group relative overflow-hidden border border-[#f0ece4]/07 hover:border-[#c9a96e]/25 transition-all duration-500 cursor-none"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.15,
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor-hover
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: 280 }}>
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <ImageWithFallback
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            style={{ filter: "grayscale(25%) contrast(1.05)" }}
          />
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 30%, rgba(8,8,8,0.95) 100%)",
          }}
        />
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: hovered ? 0.2 : 0 }}
          transition={{ duration: 0.4 }}
          style={{ backgroundColor: project.color }}
        />

        {/* Hover overlay arrow */}
        <motion.div
          className="absolute top-4 right-4 w-10 h-10 border border-[#c9a96e]/40 flex items-center justify-center"
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.7 }}
          transition={{ duration: 0.25 }}
        >
          <ArrowUpRight size={16} color="#c9a96e" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-7" style={{ backgroundColor: "#080808" }}>
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-[#c9a96e]/50"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "9px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            {project.category}
          </span>
          <span
            className="text-[#f0ece4]/25"
            style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px" }}
          >
            {project.year}
          </span>
        </div>
        <h3
          className="text-[#f0ece4] mb-2"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "28px",
            fontWeight: 300,
          }}
        >
          {project.title}
        </h3>
        <p
          className="text-[#f0ece4]/35 mb-5"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "12px",
            lineHeight: 1.7,
          }}
        >
          {project.description.slice(0, 90)}...
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 border border-[#f0ece4]/08 text-[#f0ece4]/30"
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "8px",
                letterSpacing: "0.1em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative py-40 overflow-hidden"
      style={{ backgroundColor: "#050505" }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#c9a96e]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 mb-20">
        <ScrollReveal direction="left">
          <div className="flex items-center gap-4 mb-8">
            <span
              className="text-[#c9a96e]/40 tracking-[0.4em] uppercase"
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "10px",
              }}
            >
              03 / Work
            </span>
            <div className="flex-1 h-px bg-linear-to-r from-[#c9a96e]/20 to-transparent max-w-32" />
          </div>
        </ScrollReveal>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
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
              Selected <em className="text-[#c9a96e]">projects</em>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p
              className="text-[#f0ece4]/35 max-w-sm"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "13px",
                lineHeight: 1.8,
              }}
            >
              A curated selection of work spanning product design, creative
              development, and digital experiences.
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* Featured projects */}
      <div className="max-w-7xl mx-auto px-6 md:px-0 mb-8">
        {featured.map((project, i) => (
          <FeaturedProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* Smaller project cards */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <ScrollReveal delay={0.1}>
          <p
            className="text-[#f0ece4]/25 mb-8 tracking-[0.3em] uppercase"
            style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px" }}
          >
            More Projects
          </p>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((project, i) => (
            <SmallProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
