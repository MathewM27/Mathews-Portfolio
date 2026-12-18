"use client"

import { motion } from "framer-motion"
import {
  ArrowRight,
  Code2,
  CreditCard,
  Download,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  Mail,
  Sparkles,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { projects } from "../data/projects"
import { CONTACT, LOCATION_LABEL } from "@/lib/site"

const roles = [
  "Full-Stack Developer",
  "AI Engineer",
  "Custom Software Builder",
  "Business Automation Partner",
]

function TypingRole() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [deleting, setDeleting] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    if (paused) {
      const t = setTimeout(() => { setPaused(false); setDeleting(true) }, 5000)
      return () => clearTimeout(t)
    }
    if (!deleting) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55)
        return () => clearTimeout(t)
      } else {
        setPaused(true)
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30)
        return () => clearTimeout(t)
      } else {
        setDeleting(false)
        setRoleIndex((i) => (i + 1) % roles.length)
      }
    }
  }, [displayed, deleting, paused, roleIndex])

  return (
    <span className="text-white font-bold">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  )
}

function ProjectCarouselCard() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Flagship + client work that has a screenshot (cover image, else first gallery shot)
  const featuredProjects = projects
    .filter((p) => p.tier === "flagship" || p.fullstackGroup === "client")
    .map((p) => ({
      name: p.name,
      description: p.tagline,
      image: p.images[0] ?? p.gallery?.[0]?.shots[0]?.src,
      slug: p.slug,
    }))
    .filter((p): p is typeof p & { image: string } => Boolean(p.image))

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    
    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredProjects.length)
    }, 3000)
    
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [currentIndex, mounted, featuredProjects.length])

  if (!mounted) return null

  const currentProject = featuredProjects[currentIndex]

  return (
    <motion.div
      className="bg-black border border-gray-800 rounded-xl shadow-lg overflow-hidden relative h-full cursor-pointer group"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Project Image - 50% height */}
      <div className="relative h-1/2 overflow-hidden">
        <Image
          src={currentProject.image}
          alt={currentProject.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ objectFit: "cover" }}
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Project Info - 50% height */}
      <div className="h-1/2 p-2.5 sm:p-3 flex flex-col justify-between">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-center text-white mb-1 truncate">
            {currentProject.name}
          </h4>
          <p className="text-xs  text-white text-center line-clamp-2">
            {currentProject.description}
          </p>
        </div>
        
        {/* View Project Button */}
        <Link
          href={`/projects/${currentProject.slug}`}
          className="inline-flex items-center justify-center gap-1 text-white hover:text-orange-600 font-semibold text-xs sm:text-sm mt-2 transition-colors"
        >
          View case study
          <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
        </Link>
      </div>

      
    </motion.div>
  )
}

export default function Hero() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-3 sm:px-4 lg:px-8 pt-14 sm:pt-16 pb-3 sm:pb-4 relative"
      >
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto w-full relative z-10 flex flex-col md:flex-row gap-2 sm:gap-3 lg:gap-4">

          {/* Main bento grid */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 auto-rows-auto md:auto-rows-fr">

            {/* ── Intro card: full width on mobile, 2-col × 2-row on desktop ── */}
            <motion.div
              className="col-span-2 md:col-span-2 md:row-span-2 bg-black border border-gray-800 rounded-xl p-4 sm:p-5 lg:p-6 shadow-lg relative overflow-hidden flex flex-col min-h-[180px]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col flex-1 justify-center items-center text-center relative z-10 gap-2.5 sm:gap-3">
                <motion.p
                  className="text-gray-400 text-xs sm:text-sm lg:text-base tracking-widest uppercase font-mono"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  Hi, I&apos;m
                </motion.p>

                <motion.h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-none"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                >
                  Mathews
                  <span className="sr-only"> Mwangi, full-stack software engineer in Dubai, UAE</span>
                </motion.h1>

                <motion.div
                  className="w-8 h-[2px] bg-orange-500 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                />

                <motion.div
                  className="text-sm sm:text-base lg:text-lg font-mono min-h-[1.6em]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.65, duration: 0.4 }}
                >
                  a <TypingRole />
                </motion.div>

                <motion.p
                  className="text-gray-400 text-xs sm:text-sm lg:text-lg max-w-2xl leading-relaxed"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  I build custom software and AI tools that automate your business and bring everything into one dashboard.
                </motion.p>

                <motion.p
                  className="flex items-center gap-1.5 text-gray-500 text-[11px] sm:text-xs font-mono"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.95, duration: 0.4 }}
                >
                  <MapPin className="w-3.5 h-3.5 text-orange-500" />
                  {LOCATION_LABEL}
                </motion.p>
              </div>

              <div className="mt-4 flex w-full gap-2 relative z-10">
                <motion.button
                  onClick={scrollToContact}
                  className="bg-white text-black text-sm sm:text-base px-5 py-2 rounded-lg font-semibold shadow-lg hover:bg-white/80 transition-colors flex-1 relative z-10"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                >
                  Book a service
                </motion.button>
                <a
                  href={CONTACT.resume}
                  download={CONTACT.resumeFileName}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gray-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:border-gray-500 hover:bg-gray-900 sm:text-base"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>
            </motion.div>

            {/* ── Services card: full width on mobile, 2-col on desktop ── */}
            <motion.div
              className="col-span-2 md:col-span-2 bg-black border border-gray-800 rounded-xl p-3 sm:p-3.5 lg:p-4 shadow-lg relative flex flex-col gap-1.5 sm:gap-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              

              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                {[
                  {
                    icon: <LayoutDashboard className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />,
                    title: "Custom Business Software",
                    stack: "Dashboards · Admin · Automation",
                  },
                  {
                    icon: <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />,
                    title: "AI Integration",
                    stack: "Claude · LLMs · Vision",
                  },
                  {
                    icon: <Code2 className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />,
                    title: "Full-Stack Web & Mobile",
                    stack: "Next.js · React · Go",
                  },
                  {
                    icon: <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />,
                    title: "Payments & Integrations",
                    stack: "M-Pesa · Stripe · WhatsApp",
                  },
                ].map((service) => (
                  <motion.button
                    key={service.title}
                    className="flex flex-col items-start gap-1 p-2 rounded-lg border border-gray-800 bg-black hover:border-gray-600 transition-colors group text-left"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    <div className="text-gray-400 group-hover:text-white transition-colors">
                      {service.icon}
                    </div>
                    <span className="text-white text-[11px] sm:text-xs lg:text-sm font-semibold leading-tight">
                      {service.title}
                    </span>
                    <span className="text-gray-500 text-[9px] sm:text-[10px] font-mono group-hover:text-gray-400 transition-colors">
                      {service.stack}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* ── Project carousel: desktop only ── */}
            <div className="hidden md:block md:col-span-1 md:min-h-0">
              <ProjectCarouselCard />
            </div>

            {/* ── Tech stack marquee: full-width on mobile, 1-col on desktop ── */}
            <motion.div
              className="col-span-2 md:col-span-1 bg-black border border-gray-800 rounded-xl p-2.5 lg:p-3 shadow-lg flex flex-col justify-center relative overflow-hidden min-h-[120px] md:min-h-0"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <style>{`
                @keyframes marquee-ltr { 0% { transform: translateX(0); } 100% { transform: translateX(-33.333%); } }
                @keyframes marquee-rtl { 0% { transform: translateX(-33.333%); } 100% { transform: translateX(0); } }
                .marquee-ltr { animation: marquee-ltr 22s linear infinite; }
                .marquee-rtl { animation: marquee-rtl 22s linear infinite; }
              `}</style>
              {(() => {
                // Monochrome brand glyphs, rendered white to match the dark theme
                const glyph = (slug: string) => `https://cdn.simpleicons.org/${slug}/ffffff`
                const row1 = [
                  { src: glyph("nextdotjs"), label: "Next.js" },
                  { src: glyph("react"), label: "React" },
                  { src: glyph("typescript"), label: "TypeScript" },
                  { src: glyph("go"), label: "Go" },
                  { src: glyph("python"), label: "Python" },
                ]
                const row2 = [
                  { src: glyph("anthropic"), label: "Claude" },
                  { src: glyph("postgresql"), label: "Postgres" },
                  { src: glyph("supabase"), label: "Supabase" },
                  { src: glyph("stripe"), label: "Stripe" },
                  { src: glyph("docker"), label: "Docker" },
                ]
                const Icon = ({ src, label, i }: { src: string; label: string; i: number }) => (
                  <div key={i} className="flex flex-col items-center gap-1.5 group flex-shrink-0">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 lg:w-10 lg:h-10 flex items-center justify-center rounded-xl bg-gray-900 border border-gray-800 group-hover:border-gray-600 transition-colors p-1.5">
                      <img src={src} alt={label} loading="lazy" className="w-full h-full object-contain p-0.5" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] text-gray-500 group-hover:text-gray-400 transition-colors">{label}</span>
                  </div>
                )
                return (
                  <div className="flex flex-col gap-4 sm:gap-5">
                    <div className="overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                      <div className="marquee-ltr flex gap-6 sm:gap-8 md:gap-5 w-max">
                        {[...row1, ...row1, ...row1].map((item, i) => <Icon key={i} {...item} i={i} />)}
                      </div>
                    </div>
                    <div className="overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                      <div className="marquee-rtl flex gap-6 sm:gap-8 md:gap-5 w-max">
                        {[...row2, ...row2, ...row2].map((item, i) => <Icon key={i} {...item} i={i} />)}
                      </div>
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          </div>

          {/* ── Social sidebar: vertical on desktop, horizontal strip on mobile ── */}
          <motion.div
            className="flex flex-row md:flex-col items-center justify-center bg-black border border-gray-800 rounded-xl p-2 sm:p-2.5 lg:p-3 shadow-lg md:w-12 lg:w-14 gap-2 sm:gap-3 md:gap-3 lg:gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {[
              { href: CONTACT.linkedin, label: "LinkedIn", icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
              { href: CONTACT.github, label: "GitHub", icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg> },
              { href: CONTACT.whatsapp, label: "WhatsApp", icon: <MessageCircle className="w-4 h-4" /> },
              { href: `mailto:${CONTACT.email}`, label: "Email", icon: <Mail className="w-4 h-4" /> },
            ].map(({ href, label, icon }) => (
              <Link key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <motion.div
                  className="bg-black border border-gray-800 p-2 rounded-full text-white hover:bg-white hover:text-black transition-colors"
                  whileHover={{ y: -2 }}
                >
                  {icon}
                </motion.div>
              </Link>
            ))}
          </motion.div>

        </div>
      </section>
    </>
  )
}