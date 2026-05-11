import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Send,
  Github,
  Linkedin,
  Mail,
  Phone,
  CalendarDays,
  Paperclip,
} from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

interface FormData {
  name: string;
  email: string;
  project: string;
  message: string;
}

const CONTACT_EMAIL = "lumborhenrhena@gmail.com";
const CONTACT_PHONE = "+639612961879";
const BOOK_CALL_URL = "https://calendly.com/your-handle/intro-call";
const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL ?? "/api/contact";

const socials = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/rrlWakai",
    username: "@rrlWakai",
  },
  { icon: Linkedin, label: "LinkedIn", href: "#", username: "rhenrhenalumbo" },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:lumborhenrhena@gmail.com",
    username: "lumborhenrhena@gmail.com",
  },
];

function FloatingLabel({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      animate={{
        y: value ? -22 : 0,
        scale: value ? 0.8 : 1,
        color: value ? "#c9a96e" : "rgba(240,236,228,0.25)",
      }}
      initial={{ y: 0, color: "rgba(240,236,228,0.25)" }}
      transition={{ duration: 0.25, ease: [0.76, 0, 0.24, 1] }}
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: "13px",
        letterSpacing: "0.05em",
        transformOrigin: "left center",
      }}
    >
      {label}
    </motion.div>
  );
}

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    project: "",
    message: "",
  });
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError("");

    try {
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("email", formData.email);
      payload.append("project", formData.project);
      payload.append("message", formData.message);

      if (attachment) {
        payload.append("attachment", attachment);
      }

      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        "Message couldn't be sent right now. Please use direct email below.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-40 px-6 md:px-16 lg:px-24 overflow-hidden"
      style={{ backgroundColor: "#050505" }}
      ref={ref}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#c9a96e]/15 to-transparent" />

      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: 800,
          height: 400,
          background:
            "radial-gradient(ellipse at center bottom, rgba(201,169,110,0.04) 0%, transparent 70%)",
        }}
      />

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
              05 / Contact
            </span>
            <div className="flex-1 h-px bg-linear-to-r from-[#c9a96e]/20 to-transparent max-w-32" />
          </div>
        </ScrollReveal>

        {/* Big CTA headline */}
        <div className="mb-24">
          <div className="overflow-hidden mb-2">
            <ScrollReveal duration={1}>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(52px, 8vw, 110px)",
                  fontWeight: 300,
                  lineHeight: 0.95,
                  letterSpacing: "-0.02em",
                  color: "#f0ece4",
                }}
              >
                Let's build
              </h2>
            </ScrollReveal>
          </div>
          <div className="overflow-hidden flex items-center gap-6">
            <ScrollReveal duration={1} delay={0.1}>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(52px, 8vw, 110px)",
                  fontWeight: 300,
                  lineHeight: 0.95,
                  letterSpacing: "-0.02em",
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(201,169,110,0.5)",
                }}
              >
                something
              </h2>
            </ScrollReveal>
            <ScrollReveal duration={1} delay={0.2}>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(52px, 8vw, 110px)",
                  fontWeight: 300,
                  lineHeight: 0.95,
                  letterSpacing: "-0.02em",
                  color: "#c9a96e",
                  fontStyle: "italic",
                }}
              >
                great.
              </h2>
            </ScrollReveal>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32">
          {/* Left — Form */}
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="space-y-10"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {/* Name */}
                <div className="relative pb-4 border-b border-[#f0ece4]/10 focus-within:border-[#c9a96e]/40 transition-colors duration-300">
                  <FloatingLabel label="Your Name" value={formData.name} />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-transparent pt-4 outline-none text-[#f0ece4]"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "15px",
                      caretColor: "#c9a96e",
                    }}
                    required
                  />
                </div>

                {/* Email */}
                <div className="relative pb-4 border-b border-[#f0ece4]/10 focus-within:border-[#c9a96e]/40 transition-colors duration-300">
                  <FloatingLabel label="Email Address" value={formData.email} />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-transparent pt-4 outline-none text-[#f0ece4]"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "15px",
                      caretColor: "#c9a96e",
                    }}
                    required
                  />
                </div>

                {/* Project type */}
                <div className="relative pb-4 border-b border-[#f0ece4]/10 focus-within:border-[#c9a96e]/40 transition-colors duration-300">
                  <FloatingLabel
                    label="Project Type"
                    value={formData.project}
                  />
                  <input
                    type="text"
                    value={formData.project}
                    onChange={(e) =>
                      setFormData({ ...formData, project: e.target.value })
                    }
                    onFocus={() => setFocused("project")}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-transparent pt-4 outline-none text-[#f0ece4]"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "15px",
                      caretColor: "#c9a96e",
                    }}
                    placeholder=""
                  />
                </div>

                {/* Message */}
                <div className="relative pb-4 border-b border-[#f0ece4]/10 focus-within:border-[#c9a96e]/40 transition-colors duration-300">
                  <motion.div
                    className="absolute top-4 pointer-events-none"
                    animate={{
                      y: formData.message ? -22 : 0,
                      scale: formData.message ? 0.8 : 1,
                      color: formData.message
                        ? "#c9a96e"
                        : "rgba(240,236,228,0.25)",
                    }}
                    initial={{ y: 0, color: "rgba(240,236,228,0.25)" }}
                    transition={{ duration: 0.25 }}
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "13px",
                      transformOrigin: "left center",
                    }}
                  >
                    Your Message
                  </motion.div>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-transparent pt-8 outline-none text-[#f0ece4] resize-none"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "15px",
                      caretColor: "#c9a96e",
                    }}
                    required
                  />
                </div>

                {/* Attachment */}
                <div className="relative pb-4 border-b border-[#f0ece4]/10 focus-within:border-[#c9a96e]/40 transition-colors duration-300">
                  <label
                    className="flex items-center gap-3 text-[#f0ece4]/55 cursor-pointer"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "14px",
                    }}
                  >
                    <Paperclip size={14} color="rgba(201,169,110,0.7)" />
                    <span>{attachment ? attachment.name : "Attach File"}</span>
                    <input
                      type="file"
                      onChange={(e) =>
                        setAttachment(e.target.files?.[0] ?? null)
                      }
                      className="hidden"
                    />
                  </label>
                </div>

                {submitError && (
                  <p
                    className="text-red-300/80"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "13px",
                    }}
                  >
                    {submitError}
                  </p>
                )}

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full py-5 overflow-hidden border border-[#c9a96e]/30 text-[#c9a96e] hover:text-[#050505] transition-colors duration-500"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "12px",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    cursor: "none",
                  }}
                  data-cursor-hover
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-[#c9a96e]"
                    initial={{ y: "100%" }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                  />
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {loading ? (
                      <motion.div
                        className="w-4 h-4 border border-current rounded-full border-t-transparent"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    ) : (
                      <>
                        Send Message
                        <Send size={14} />
                      </>
                    )}
                  </span>
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="flex flex-col justify-center py-20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              >
                <motion.div
                  className="w-16 h-16 border border-[#c9a96e]/40 rounded-full flex items-center justify-center mb-8"
                  animate={{ scale: [0, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="w-2 h-2 rounded-full bg-[#c9a96e]" />
                </motion.div>
                <h3
                  className="text-[#f0ece4] mb-4"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "36px",
                    fontWeight: 300,
                  }}
                >
                  Message received
                </h3>
                <p
                  className="text-[#f0ece4]/40"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "14px",
                    lineHeight: 1.8,
                  }}
                >
                  Thank you for reaching out. I'll review your message and get
                  back to you within 24 hours.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Right — Info */}
          <div className="flex flex-col justify-between">
            {/* Contact info */}
            <div>
              <ScrollReveal delay={0.3}>
                <p
                  className="text-[#f0ece4]/40 mb-12"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "14px",
                    lineHeight: 1.9,
                  }}
                >
                  I'm currently open to new opportunities — whether it's a
                  full-time role, a freelance project, or a creative
                  collaboration. Let's create something extraordinary together.
                </p>
              </ScrollReveal>

              {/* Direct email */}
              <ScrollReveal delay={0.4}>
                <div className="mb-12">
                  <p
                    className="text-[#f0ece4]/25 mb-3"
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "9px",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                    }}
                  >
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="group flex items-center gap-2 text-[#f0ece4]/70 hover:text-[#c9a96e] transition-colors duration-300"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "18px",
                      letterSpacing: "0.02em",
                    }}
                    data-cursor-hover
                  >
                    {CONTACT_EMAIL}
                    <motion.span
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      whileHover={{ rotate: 45 }}
                    >
                      <ArrowUpRight size={18} />
                    </motion.span>
                  </a>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.45}>
                <div className="grid sm:grid-cols-2 gap-3 mb-12">
                  <a
                    href={`tel:${CONTACT_PHONE}`}
                    className="group flex items-center justify-center gap-2 py-4 border border-[#c9a96e]/25 text-[#f0ece4]/75 hover:bg-[#c9a96e] hover:text-[#050505] transition-all duration-300"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "12px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                    }}
                    data-cursor-hover
                  >
                    <Phone size={14} />
                    Call
                  </a>
                  <a
                    href={BOOK_CALL_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-center gap-2 py-4 border border-[#c9a96e]/25 text-[#f0ece4]/75 hover:bg-[#c9a96e] hover:text-[#050505] transition-all duration-300"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "12px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                    }}
                    data-cursor-hover
                  >
                    <CalendarDays size={14} />
                    Book A Call
                  </a>
                </div>
              </ScrollReveal>

              {/* Social links */}
              <ScrollReveal delay={0.5}>
                <div>
                  <p
                    className="text-[#f0ece4]/25 mb-4"
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "9px",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                    }}
                  >
                    Find Me Online
                  </p>
                  <div className="space-y-3">
                    {socials.map((social) => (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        className="group flex items-center gap-4 py-3 border-b border-[#f0ece4]/06 hover:border-[#c9a96e]/20 transition-colors duration-300"
                        style={{ cursor: "none" }}
                        data-cursor-hover
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <social.icon size={14} color="rgba(201,169,110,0.5)" />
                        <span
                          className="text-[#f0ece4]/40 group-hover:text-[#f0ece4]/70 transition-colors duration-300 flex-1"
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: "12px",
                          }}
                        >
                          {social.username}
                        </span>
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          color="rgba(201,169,110,0.6)"
                        />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Footer */}
            <ScrollReveal delay={0.6}>
              <div className="mt-16 pt-8 border-t border-[#f0ece4]/06">
                <p
                  className="text-[#f0ece4]/20"
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "9px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  © 2026 Rhen-Rhen A. Lumbo. All rights reserved.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
