"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { LOCATION_LABEL } from "@/lib/site"


const stackTiers = [
  {
    label: "Full-stack",
    sublabel: "web and mobile products",
    tags: ["Golang", "TypeScript", "Next.js", "React", "React Native", "Python", "Django"],
    accent: "text-white border-gray-700 bg-gray-900",
  },
  {
    label: "AI & automation",
    sublabel: "where it saves real time",
    tags: ["n8n", "Zoho Zia Agents", "LangChain", "Claude Code"],
    accent: "text-white border-gray-700 bg-gray-900",
  },
  {
    label: "Data & integrations",
    sublabel: "databases and payments",
    tags: ["PostgreSQL", "Supabase", "Redis", "M-Pesa (Daraja)", "Stripe"],
    accent: "text-gray-300 border-gray-800 bg-gray-950",
  },
  {
    label: "Shipping & quality",
    sublabel: "deployed, tested, backed up",
    tags: ["Docker", "GitHub Actions", "Vercel", "Linux VPS", "Caddy", "Playwright", "Vitest", "Go test"],
    accent: "text-gray-300 border-gray-800 bg-gray-950",
  },
]

// Client work only — Alebus is counted separately as the flagship
const results = [
  { value: "5", label: "Client systems built" },
  { value: "4", label: "Industries" },
  { value: "3", label: "Countries" },
]

export default function About() {
  return (
    <section id="about" className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl lg:max-w-[1400px] mx-auto">

        {/* Section heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-white text-center mb-10 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 lg:gap-4">

          {/* ── Left: Identity card ── */}
          <motion.div
            className="md:col-span-2 bg-black border border-gray-800 rounded-xl p-5 sm:p-6 flex flex-col gap-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {/* Photo */}
            <div className="relative w-full h-[260px] sm:h-[360px] md:aspect-square md:h-auto rounded-xl overflow-hidden bg-gray-900">
              <Image
                src="/bg.jpg"
                alt="Mathews Mwangi"
                fill
                className="object-cover object-[center_20%]"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>

            {/* Identity */}
            <div className="flex flex-col gap-1 items-center text-center md:items-start md:text-left">
              <h2 className="text-lg font-bold text-white">Mathews Mwangi</h2>
              <p className="text-xs text-gray-400 font-mono">Full-Stack Developer & AI Engineer</p>
              <p className="text-xs text-gray-600 flex items-center gap-1 mt-0.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3 h-3 flex-shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {LOCATION_LABEL}
              </p>
            </div>

          </motion.div>

          {/* ── Right: Story card ── */}
          <motion.div
            className="md:col-span-3 bg-black border border-gray-800 rounded-xl p-5 sm:p-6 lg:p-8 flex flex-col gap-5 sm:gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {/* Story */}
            <div className="flex flex-col gap-4">
              <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">The story</p>

              <p className="text-white text-sm sm:text-base leading-relaxed">
                I&apos;m a freelance <span className="font-semibold">full-stack developer and AI engineer</span>. I build custom software that automates the day-to-day of a business and brings everything into one dashboard: bookings, quotes, invoices, payments, customers and staff. My clients are business owners in aviation, automotive, hospitality and real estate across the UAE, Kenya and Mauritius.
              </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-800 w-full" />

            {/* Stack tiers */}
            <div className="flex flex-col gap-4">
              {stackTiers.map((tier) => (
                <div key={tier.label} className="flex flex-col gap-1.5">
                  <p className="text-gray-300 text-[10px] font-mono uppercase tracking-widest">{tier.label}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {tier.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] sm:text-xs font-mono rounded px-2 py-0.5 border ${tier.accent}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Results + actions, pinned to the bottom of the card */}
            <div className="mt-auto flex flex-col gap-5 pt-2">
              <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-gray-800 bg-gray-800">
                {results.map((r) => (
                  <div key={r.label} className="flex flex-col-reverse justify-end gap-1 bg-black p-3 sm:p-4">
                    <dt className="text-[11px] leading-snug text-gray-400">{r.label}</dt>
                    <dd className="whitespace-nowrap font-mono text-xl font-bold text-orange-500 sm:text-2xl">{r.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-gray-200"
                >
                  Start a project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
