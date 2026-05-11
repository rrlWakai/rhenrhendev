import React, { useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Journey", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 50));
    return unsub;
  }, [scrollY]);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-1000 px-8 py-6 flex items-center justify-between"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Backdrop blur background on scroll */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            backgroundColor: scrolled ? "rgba(5,5,5,0.8)" : "transparent",
            backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
          }}
          transition={{ duration: 0.4 }}
          style={{
            borderBottom: scrolled
              ? "1px solid rgba(201,169,110,0.08)"
              : "none",
          }}
        />

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="relative z-10 flex items-center gap-3 group"
          data-cursor-hover
        >
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 rounded-full border border-[#c9a96e]/40 group-hover:border-[#c9a96e]/80 transition-colors duration-300" />
            <div className="absolute inset-[30%] rounded-full bg-[#c9a96e] group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span
            className="text-[#f0ece4] tracking-[0.2em] uppercase"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "12px",
              fontWeight: 500,
            }}
          >
            Rhen-Rhen.DEV
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 relative z-10">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="relative group text-[#f0ece4]/50 hover:text-[#f0ece4] transition-colors duration-300"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "12px",
                letterSpacing: "0.15em",
                fontWeight: 500,
                textTransform: "uppercase",
                background: "none",
                border: "none",
                cursor: "none",
              }}
              data-cursor-hover
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#c9a96e] group-hover:w-full transition-all duration-400 ease-out" />
            </motion.button>
          ))}
        </nav>

        {/* CTA */}
        <motion.button
          onClick={() => handleNav("#contact")}
          className="hidden md:flex relative z-10 items-center gap-2 px-5 py-2.5 border border-[#c9a96e]/30 text-[#c9a96e] hover:bg-[#c9a96e]/10 hover:border-[#c9a96e]/60 transition-all duration-300 group"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "11px",
            letterSpacing: "0.2em",
            fontWeight: 500,
            textTransform: "uppercase",
            cursor: "none",
          }}
          data-cursor-hover
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>Hire Me</span>
          <span className="w-1 h-1 rounded-full bg-[#c9a96e] group-hover:scale-150 transition-transform duration-300" />
        </motion.button>

        {/* Mobile menu button */}
        <button
          title="sa"
          className="md:hidden relative z-10 w-8 h-6 flex flex-col justify-between"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <motion.span
            className="block h-px bg-[#f0ece4]"
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 11 : 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block h-px bg-[#f0ece4]"
            animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block h-px bg-[#f0ece4]"
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -11 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </motion.header>

      {/* Mobile Menu */}
      <motion.div
        className="fixed inset-0 z-999 flex flex-col items-center justify-center md:hidden"
        style={{ backgroundColor: "#050505" }}
        initial={{ clipPath: "circle(0% at 100% 0%)" }}
        animate={{
          clipPath: menuOpen
            ? "circle(150% at 100% 0%)"
            : "circle(0% at 100% 0%)",
        }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="text-[#f0ece4] hover:text-[#c9a96e] transition-colors duration-300"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "42px",
                fontWeight: 300,
                letterSpacing: "0.05em",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
              initial={{ opacity: 0, x: -40 }}
              animate={{
                opacity: menuOpen ? 1 : 0,
                x: menuOpen ? 0 : -40,
              }}
              transition={{
                delay: menuOpen ? 0.2 + i * 0.08 : 0,
                duration: 0.5,
              }}
            >
              {link.label}
            </motion.button>
          ))}
        </nav>
      </motion.div>
    </>
  );
}
