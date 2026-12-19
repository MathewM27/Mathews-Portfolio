"use client"

import React, { Fragment, useCallback, useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, FolderOpen, Hammer, Lock, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { DeviceComposite } from "./DeviceFrames"
import {
  clientProjects,
  currentlyBuilding,
  fullstackGroups,
  personalProjects,
  projectsByTier,
  showcaseShots,
  statusLabel,
  tierMeta,
  type GalleryShot,
  type Project,
  type ProjectStatus,
} from "../data/projects"

const statusStyle: Record<ProjectStatus, string> = {
  live: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  completed: "text-sky-400 border-sky-500/30 bg-sky-500/10",
  "in-development": "text-orange-400 border-orange-500/30 bg-orange-500/10",
  planned: "text-gray-400 border-gray-700 bg-gray-900",
}

function StatusPill({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${statusStyle[status]}`}
    >
      {statusLabel[status]}
    </span>
  )
}

function StackPills({ stack, max }: { stack: string[]; max?: number }) {
  const shown = max ? stack.slice(0, max) : stack
  const extra = max ? stack.length - shown.length : 0
  return (
    <div className="flex flex-wrap gap-1.5">
      {shown.map((tool) => (
        <span
          key={tool}
          className="rounded-md border border-gray-800 bg-black px-2 py-0.5 font-mono text-[10px] text-gray-400"
        >
          {tool}
        </span>
      ))}
      {extra > 0 && (
        <span className="rounded-md border border-gray-800 bg-black px-2 py-0.5 font-mono text-[10px] text-gray-500">
          +{extra}
        </span>
      )}
    </div>
  )
}

function TierHeader({ index, label, sub }: { index: number; label: string; sub: string }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-orange-500">0{index}</span>
        <h3 className="text-base sm:text-lg font-bold uppercase tracking-wider text-white">{label}</h3>
        <span className="h-px flex-1 bg-gray-800" />
      </div>
      <p className="mt-2 max-w-2xl text-sm text-gray-400">{sub}</p>
    </div>
  )
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
}

/* ── Tier 1 — Flagship ───────────────────────────────────────────────────── */
function ArchitectureNodes({
  architecture,
  centered,
}: {
  architecture: string
  centered?: boolean
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${centered ? "justify-center" : ""}`}
    >
      {architecture.split("→").map((node, i, arr) => (
        <Fragment key={node}>
          <span className="rounded-lg border border-gray-800 bg-gray-950 px-2.5 py-1.5 text-xs text-gray-300">
            {node.trim()}
          </span>
          {i < arr.length - 1 && <ArrowRight className="h-3 w-3 shrink-0 text-orange-500/60" />}
        </Fragment>
      ))}
    </div>
  )
}

function FlagshipCard({ project }: { project: Project }) {
  const shots = showcaseShots(project)
  const hasComposite = Boolean(shots)

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-950 to-black p-4 transition-colors group-hover:border-gray-600 sm:p-8 lg:p-10"
      >
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Content */}
          <div className="flex flex-col">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {project.badges?.map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-orange-400"
                >
                  {b}
                </span>
              ))}
            </div>

            <h4 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {project.name}
            </h4>
            <p className="mt-1 text-sm text-gray-400 sm:text-base">{project.tagline}</p>

            {project.stats && (
              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-gray-800 bg-gray-800 sm:grid-cols-4">
                {project.stats.map((s) => (
                  <div key={s.label} className="bg-black p-3 text-center">
                    <div className="font-mono text-lg font-bold text-orange-500 sm:text-xl">
                      {s.value}
                    </div>
                    <div className="mt-1 text-[10px] leading-tight text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-1.5 sm:mt-6">
              {project.stack.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-gray-800 bg-black px-2 py-0.5 font-mono text-[10px] text-gray-400"
                >
                  {tool}
                </span>
              ))}
            </div>

            <span className="mt-7 inline-flex items-center gap-1.5 self-start rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-colors group-hover:bg-orange-500 group-hover:text-white">
              View project
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>

          {/* Visual: device preview, else architecture diagram */}
          {hasComposite ? (
            <div className="flex items-center justify-center rounded-xl border border-gray-800 bg-gradient-to-br from-gray-900 to-black p-4 sm:p-8">
              <div className="w-full max-w-[440px] transition-transform duration-500 group-hover:scale-[1.02]">
                <DeviceComposite desktop={shots!.desktop} mobile={shots!.mobile} name={project.name} />
              </div>
            </div>
          ) : (
            project.architecture && (
              <div className="flex flex-col justify-center rounded-xl border border-gray-800 bg-black p-5 sm:p-6">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-gray-500">
                  System architecture
                </p>
                <ArchitectureNodes architecture={project.architecture} />
              </div>
            )
          )}
        </div>

        {/* Architecture strip — full width once screenshots take the visual slot */}
        {project.architecture && hasComposite && (
          <div className="mt-6 rounded-xl border border-gray-800 bg-black p-5">
            <p className="mb-3 text-center font-mono text-[10px] uppercase tracking-widest text-gray-500">
              System architecture
            </p>
            <ArchitectureNodes architecture={project.architecture} centered />
          </div>
        )}
      </motion.div>
    </Link>
  )
}

/* ── Tier 2 — Distributed Systems ────────────────────────────────────────── */
function DistributedCard({ project }: { project: Project }) {
  const image = project.images[0]
  const isPlanned = project.status === "planned"

  const inner = (
    <div
      className={`flex h-full flex-col overflow-hidden rounded-xl border bg-gray-950 transition-colors ${
        isPlanned
          ? "border-gray-800/60 opacity-50"
          : "border-gray-800 group-hover:border-gray-600"
      }`}
    >
      {image && (
        <div className="relative aspect-[16/10] overflow-hidden bg-gray-900">
          <Image
            src={image}
            alt={project.name}
            fill
            sizes="340px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h4 className="text-base font-bold text-white">{project.name}</h4>
          <StatusPill status={project.status} />
        </div>
        <p className="mt-1 text-xs text-gray-400">{project.tagline}</p>

        {project.demonstrates && (
          <div className="mt-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-gray-500">
              Demonstrates
            </p>
            <ul className="mt-1.5 space-y-1">
              {project.demonstrates.map((d) => (
                <li key={d} className="flex items-center gap-2 text-xs text-gray-300">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-orange-500" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <StackPills stack={project.stack} />
          {!isPlanned && (
            <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-600 transition-colors group-hover:text-orange-500" />
          )}
        </div>
      </div>
    </div>
  )

  if (isPlanned) return <div className="h-full">{inner}</div>
  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      {inner}
    </Link>
  )
}

function CarouselButton({
  dir,
  disabled,
  onClick,
}: {
  dir: "prev" | "next"
  disabled: boolean
  onClick: () => void
}) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous" : "Next"}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-700 text-gray-400 transition-colors hover:border-gray-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
    >
      <Icon className="h-4 w-4" />
    </button>
  )
}

/** A labelled, horizontally-scrollable row of project cards (CSS scroll-snap). */
function CategoryCarousel({
  label,
  sub,
  projects,
  CardComponent = DistributedCard,
}: {
  label: string
  sub: string
  projects: Project[]
  CardComponent?: ({ project }: { project: Project }) => React.ReactElement
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const update = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    update()
    const el = trackRef.current
    if (!el) return
    el.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      el.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [update])

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>("[data-card]")
    const amount = card ? card.offsetWidth + 20 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * amount, behavior: "smooth" })
  }

  return (
    <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">{label}</h4>
          </div>
          <p className="mt-1 text-xs text-gray-500">{sub}</p>
        </div>
        {(canPrev || canNext) && (
          <div className="hidden shrink-0 gap-2 sm:flex">
            <CarouselButton dir="prev" disabled={!canPrev} onClick={() => scrollByCard(-1)} />
            <CarouselButton dir="next" disabled={!canNext} onClick={() => scrollByCard(1)} />
          </div>
        )}
      </div>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p) => (
          <div
            key={p.slug}
            data-card
            className="snap-start flex-none basis-[280px] xs:basis-[300px] sm:basis-[330px]"
          >
            <CardComponent project={p} />
          </div>
        ))}
      </div>
    </motion.div>
  )
}

function CurrentlyBuildingCard() {
  return (
    <a
      href={currentlyBuilding.github}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <div className="rounded-xl border border-dashed border-gray-700 bg-gray-950 p-5 transition-colors group-hover:border-orange-500/50">
        <div className="flex items-center gap-2 text-orange-500">
          <Hammer className="h-4 w-4" />
          <span className="font-mono text-[10px] uppercase tracking-widest">Currently building</span>
        </div>
        <h4 className="mt-2 text-base font-bold text-white">{currentlyBuilding.name}</h4>
        <p className="mt-1 text-xs text-gray-400">{currentlyBuilding.description}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white transition-colors group-hover:text-orange-500">
          Follow progress on GitHub
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </a>
  )
}

/* ── Tier 3 — Full-stack & Product ───────────────────────────────────────── */
function FullstackCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-800 bg-black transition-colors group-hover:border-gray-600">
        <div className="relative aspect-[16/10] overflow-hidden bg-gray-900">
          {project.images[0] ? (
            <Image
              src={project.images[0]}
              alt={project.name}
              fill
              sizes="340px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            // Placeholder until screenshots are added
            <div className="flex h-full flex-col justify-between bg-gradient-to-br from-gray-900 via-gray-950 to-black p-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-orange-500/80">
                {project.badges?.slice(0, 2).join(" · ") ?? "Project"}
              </span>
              <div>
                <p className="text-xl font-extrabold tracking-tight text-white/90">{project.name}</p>
                {project.stats?.[0] && (
                  <p className="mt-1 font-mono text-xs text-gray-500">
                    <span className="text-orange-500">{project.stats[0].value}</span>{" "}
                    {project.stats[0].label}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm font-bold text-white">{project.name}</h4>
            <StatusPill status={project.status} />
          </div>
          {(project.location || project.period) && (
            <p className="mt-1 font-mono text-[10px] text-gray-500">
              {[project.location, project.period].filter(Boolean).join(" · ")}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-400">{project.summary}</p>
          <div className="mt-auto flex items-end justify-between gap-2 pt-4">
            <StackPills stack={project.stack} max={3} />
            <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-600 transition-colors group-hover:text-orange-500" />
          </div>
        </div>
      </div>
    </Link>
  )
}

/* ── Client work (homepage) ──────────────────────────────────────────────── */
function ClientVisual({ project, wide }: { project: Project; wide?: boolean }) {
  const image = project.images[0]
  const frame = `relative overflow-hidden bg-gray-900 ${
    wide ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]" : "aspect-[16/9]"
  }`
  const shots = showcaseShots(project)
  if (shots) {
    return (
      <div className={`${frame} flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-950 to-black`}>
        <div className="w-[78%] max-w-[460px] transition-transform duration-500 group-hover:scale-[1.03]">
          <DeviceComposite desktop={shots.desktop} mobile={shots.mobile} name={project.name} />
        </div>
      </div>
    )
  }
  if (image) {
    return (
      <div className={frame}>
        <Image
          src={image}
          alt={`${project.name} — ${project.tagline}`}
          fill
          sizes={wide ? "(max-width: 1024px) 100vw, 640px" : "(max-width: 1024px) 100vw, 600px"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>
    )
  }
  // Placeholder until screenshots are added
  const stat = project.stats?.[0]
  return (
    <div className={`${frame} bg-gradient-to-br from-gray-900 via-gray-950 to-black`}>
      <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <span className="font-mono text-[10px] uppercase tracking-widest text-orange-500/80">
          {project.industry ?? "Client project"}
        </span>
        <div>
          <p className="text-3xl font-extrabold tracking-tight text-white/90 sm:text-4xl">{project.name}</p>
          {stat && (
            <p className="mt-2 font-mono text-sm text-gray-500">
              <span className="text-orange-500">{stat.value}</span> {stat.label}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function ClientCard({ project, wide, index }: { project: Project; wide?: boolean; index: number }) {
  return (
    <div className={`group h-full ${wide ? "lg:col-span-2" : ""}`}>
      <motion.article
        {...fadeUp}
        transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
        className={`relative h-full overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-950 to-black transition-colors group-hover:border-gray-600 ${
          wide ? "flex flex-col lg:grid lg:grid-cols-2" : "flex flex-col"
        }`}
      >
        <ClientVisual project={project} wide={wide} />

        <div className="flex flex-1 flex-col p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            {project.industry && (
              <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-orange-400">
                {project.industry}
              </span>
            )}
            <StatusPill status={project.status} />
            {project.isPrivate && (
              <span className="inline-flex items-center gap-1 rounded-full border border-gray-700 bg-gray-900 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-gray-300">
                <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                Private
              </span>
            )}
          </div>

          <h4 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {project.name}
          </h4>
          <p className="mt-1 text-sm text-gray-300">{project.tagline}</p>
          {(project.location || project.period) && (
            <p className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-gray-500">
              <MapPin className="h-3 w-3 text-orange-500" />
              {[project.location, project.period].filter(Boolean).join(" · ")}
            </p>
          )}

          <p className="mt-4 text-sm leading-relaxed text-gray-400">{project.summary}</p>

          {project.stats && (
            <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-gray-800 bg-gray-800">
              {project.stats.slice(0, 3).map((s) => (
                <div key={s.label} className="bg-black p-3 text-center">
                  <div className="font-mono text-base font-bold text-orange-500 sm:text-lg">{s.value}</div>
                  <div className="mt-1 text-[10px] leading-tight text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-auto pt-6">
            <StackPills stack={project.stack} max={5} />
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              {/* Stretched link: the whole card opens the project page */}
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`View project: ${project.name}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-white transition-colors after:absolute after:inset-0 after:z-[1] after:content-[''] group-hover:text-orange-500"
              >
                View project
                <ArrowRight className="h-4 w-4" />
              </Link>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Go to the ${project.name} site (opens in a new tab)`}
                  className="relative z-10 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-gray-200"
                >
                  Go to site
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  )
}

function OtherProjectsCard() {
  const others = personalProjects()
  return (
    <Link href="/projects" className="group block">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-5 rounded-2xl border border-dashed border-gray-700 bg-gray-950/50 p-6 transition-colors group-hover:border-gray-500 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="rounded-xl border border-gray-800 bg-black p-3">
            <FolderOpen className="h-6 w-6 text-orange-500" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white">Other personal projects</h4>
            <p className="mt-1 text-sm text-gray-400">
              {others.length} more builds — AI tools, machine learning and full-stack experiments.
            </p>
            <p className="mt-2 font-mono text-[11px] text-gray-500">
              {others.slice(0, 4).map((p) => p.name).join(" · ")}
              {others.length > 4 ? " · …" : ""}
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-gray-700 px-5 py-2 text-sm font-semibold text-white transition-colors group-hover:border-orange-500 group-hover:text-orange-400 sm:self-center">
          View all
          <ArrowRight className="h-4 w-4" />
        </span>
      </motion.div>
    </Link>
  )
}

/** Personal / study projects grouped into carousels — rendered on /projects. */
export function PersonalProjects() {
  const personal = personalProjects()
  return (
    <div className="space-y-12">
      {fullstackGroups
        .filter((g) => g.id !== "client")
        .map((g) => {
          const groupProjects = personal.filter((p) => p.fullstackGroup === g.id)
          if (groupProjects.length === 0) return null
          return (
            <CategoryCarousel
              key={g.id}
              label={g.label}
              sub={g.sub}
              projects={groupProjects}
              CardComponent={FullstackCard}
            />
          )
        })}
    </div>
  )
}

export default function ProjectShowcase() {
  const flagship = projectsByTier("flagship")[0]
  const client = clientProjects()
  // With an odd number of cards, the first spans the full row so the grid stays even
  const featureFirst = client.length % 2 === 1

  return (
    <section id="projects" className="bg-black px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-10 text-center sm:mb-14">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Selected Work</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-400 sm:text-base">
            Live systems built for real businesses — and the flagship platform that shows how I
            build.
          </p>
        </div>

        {/* 01 — Flagship */}
        {flagship && (
          <div className="mb-16">
            <TierHeader index={1} label={tierMeta.flagship.heading} sub={tierMeta.flagship.sub} />
            <FlagshipCard project={flagship} />
          </div>
        )}

        {/* 02 — Client work */}
        {client.length > 0 && (
          <div className="mb-12">
            <TierHeader
              index={2}
              label="Client Work"
              sub="Custom software running real businesses in the UAE, Kenya and Mauritius — across real estate, automotive, aviation and hospitality."
            />
            <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
              {client.map((p, i) => (
                <ClientCard key={p.slug} project={p} index={i} wide={featureFirst && i === 0} />
              ))}
            </div>
          </div>
        )}

        {/* Other personal projects → /projects */}
        <OtherProjectsCard />
      </div>
    </section>
  )
}
