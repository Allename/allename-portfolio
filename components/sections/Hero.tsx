"use client"

import { motion, type Variants } from "framer-motion"
import { MapPin } from "lucide-react"

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function DevToIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 2.44.04 2.45.56-.02c.41 0 .63-.07.83-.26.24-.24.26-.36.26-2.2 0-1.91-.02-1.96-.29-2.18zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H4.71V8.53h1.4c1.67 0 2.16.18 2.6.9.27.43.29.53.32 2.57.05 2.23-.02 2.73-.47 3.3zm5.09-5.47h-2.47v1.77h1.52v1.28l-.72.04-.75.03v1.77l1.22.03 1.2.04v1.28h-1.6c-1.53 0-1.6-.01-1.87-.3l-.3-.28v-3.16c0-3.02.01-3.18.25-3.48.23-.31.25-.31 1.88-.31h1.64v1.29zm4.68 5.45c-.17.43-.64.79-1 .79-.18 0-.45-.15-.67-.39-.32-.32-.45-.63-.82-2.08l-.9-3.39-.45-1.67h.76c.4 0 .75.02.75.05 0 .06 1.16 4.54 1.26 4.83.04.15.32-.7.73-2.3l.63-2.53h.79c.43 0 .79.01.79.04 0 .13-1.67 6.32-1.87 6.65z" />
    </svg>
  )
}

function MediumIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  )
}

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/allename", icon: LinkedinIcon },
  { label: "Github", href: "https://github.com/allename", icon: GithubIcon },
  { label: "Dev.to", href: "https://dev.to/allename_dev", icon: DevToIcon },
  { label: "Medium", href: "https://medium.com/@allename", icon: MediumIcon },
]

const feathers = [
  { left: "10%", size: 14, duration: "24s", delay: "0s", x: "70px", opacity: 0.14 },
  { left: "42%", size: 10, duration: "30s", delay: "7s", x: "-50px", opacity: 0.1 },
  { left: "70%", size: 16, duration: "26s", delay: "14s", x: "90px", opacity: 0.12 },
]

function Feather({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 2} viewBox="0 0 20 40" fill="none" aria-hidden="true">
      <path
        d="M10 1C5 8 2 16 3 27c1 8 4 12 7 12s6-4 7-12C18 16 15 8 10 1z"
        fill="#c92a33"
        opacity="0.9"
      />
      <path d="M10 4v34" stroke="#0b0a0a" strokeWidth="0.8" opacity="0.6" />
    </svg>
  )
}

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-background">
      {/* Giant rotating sharingan watermark */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/itachi.sharingan.svg"
        alt=""
        aria-hidden="true"
        className="sharingan-spin hidden md:block absolute -right-[15%] top-1/2 -translate-y-1/2 w-[55vw] max-w-[720px] opacity-[0.12] mix-blend-screen pointer-events-none select-none"
        style={{ filter: "sepia(1) saturate(3) hue-rotate(310deg)" }}
      />

      {/* SVG filter: isolate red-dominant pixels (Sharingan eyes) */}
      <svg aria-hidden="true" className="absolute w-0 h-0 overflow-hidden">
        <defs>
          <filter id="itachi-red-eyes" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="2 -1 -1 0 0
                      0  0  0 0 0
                      0  0  0 0 0
                      0  0  0 1 0"
            />
          </filter>
        </defs>
      </svg>

      {/* Mobile layer 1: face silhouette — brightness-boosted greyscale */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/itachi-icon.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none md:hidden"
        style={{ filter: "grayscale(1) brightness(3) contrast(1.2)", opacity: 0.02 }}
      />

      {/* Mobile layer 2: red eye glow — screen blended on top */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/itachi-icon.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none md:hidden mix-blend-screen"
        style={{ filter: "url(#itachi-red-eyes)", opacity: 0.25 }}
      />

      {/* Drifting crow feathers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {feathers.map((f, i) => (
          <span
            key={i}
            className="feather"
            style={
              {
                left: f.left,
                "--feather-duration": f.duration,
                "--feather-delay": f.delay,
                "--feather-x": f.x,
                "--feather-opacity": f.opacity,
              } as React.CSSProperties
            }
          >
            <Feather size={f.size} />
          </span>
        ))}
      </div>

      {/* Vertical Japanese rail */}
      <span
        aria-hidden="true"
        className="vertical-rl absolute right-6 top-1/2 -translate-y-1/2 hidden lg:block font-display text-sm tracking-[0.5em] text-[var(--text-muted)]/35 select-none"
      >
        うちはイタチ
      </span>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-5 md:gap-7"
        >
          <motion.p
            variants={item}
            className="font-mono text-xs tracking-[0.35em] uppercase text-[var(--text-muted)]"
          >
            Frontend Engineer
          </motion.p>

          {/* Editorial stacked name */}
          <motion.h1 variants={item} className="leading-[0.9] font-bold tracking-tight">
            <span className="block text-[clamp(2.8rem,11vw,7.5rem)] uppercase">Allename</span>
            <span className="block text-[clamp(2.8rem,11vw,7.5rem)] uppercase">Anthony</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-md text-xs md:text-base text-[var(--text-muted)] leading-relaxed"
          >
            Clean architecture, maintainable code, and experiences users genuinely
            enjoy — that&apos;s the craft I care about.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -2 }}
            href="mailto:allename.dev@gmail.com"
            className="flex w-fit items-center gap-2 px-6 py-3 rounded bg-[var(--accent-red)] text-white text-sm shadow-[0_0_24px_rgba(201,42,51,0.3)] hover:bg-[#e03e48] transition-all duration-200"
          >
            Let&apos;s work
          </motion.a>

          {/* Social links: icon-only on mobile, numbered labels on desktop */}
          <motion.nav variants={item} aria-label="Social links" className="flex items-center gap-5 md:flex-wrap md:gap-x-7 md:gap-y-3 pt-1">
            {socialLinks.map((link, i) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="group flex items-center gap-1.5 text-[var(--text-muted)] hover:text-foreground transition-colors duration-200"
                >
                  {/* Mobile: larger icon only */}
                  <Icon className="md:hidden w-[18px] h-[18px] group-hover:text-[var(--accent-red)] transition-colors duration-200" />
                  {/* Desktop: numbered label + icon */}
                  <span className="hidden md:flex items-baseline gap-1.5 text-sm">
                    <span className="font-mono text-[10px] text-[var(--accent-red)]/80">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="brush-link">{link.label}</span>
                    <Icon className="w-3 h-3 self-center opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </span>
                </a>
              )
            })}
          </motion.nav>

          <motion.div
            variants={item}
            className="flex items-center gap-2 pt-2 text-[var(--text-muted)]/70 text-xs font-mono tracking-wider"
          >
            <MapPin className="h-3.5 w-3.5" />
            <p>Lagos, Nigeria</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-6 md:left-12 flex items-center gap-3 text-[var(--text-muted)]/50"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.span
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="block w-px h-10 origin-top bg-gradient-to-b from-[var(--accent-red)] to-transparent"
        />
      </motion.div>
    </section>
  )
}
