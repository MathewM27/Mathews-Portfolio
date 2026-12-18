import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PersonalProjects } from "../components/ProjectShowcase"
import { personalProjects } from "../data/projects"
import { SITE_NAME, SITE_URL } from "@/lib/site"

const DESCRIPTION =
  "Personal projects by Mathews Mwangi — AI-powered tools, machine learning and computer vision models, and full-stack web platforms."

export const metadata: Metadata = {
  title: "Personal Projects",
  description: DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: SITE_NAME,
    url: `${SITE_URL}/projects`,
    title: `Personal Projects | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
}

export default function PersonalProjectsPage() {
  const projects = personalProjects()
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Personal Projects",
    url: `${SITE_URL}/projects`,
    description: DESCRIPTION,
    author: { "@id": `${SITE_URL}/#person` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: `${SITE_URL}/projects/${p.slug}`,
      })),
    },
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Slim header */}
      <header className="sticky top-0 z-50 border-b border-gray-800 bg-black/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" aria-label="Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Mathews-dark.svg" alt="Mathews Mwangi" className="h-8 w-auto" />
          </Link>
          <Link
            href="/#projects"
            className="flex items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to client work
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-10 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-widest text-orange-500">Beyond client work</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">Personal Projects</h1>
          <p className="mt-3 max-w-2xl text-sm text-gray-400 sm:text-base">
            {projects.length} projects I built to learn, experiment and test ideas — AI-powered tools,
            machine learning models and full-stack platforms.
          </p>
        </div>

        <PersonalProjects />

        <div className="mt-14 border-t border-gray-800 pt-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to client work
          </Link>
        </div>
      </section>
    </main>
  )
}
