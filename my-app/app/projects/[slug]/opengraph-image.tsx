import { ImageResponse } from "next/og"
import { OgCard } from "@/lib/og"
import { getProject, projects, tierMeta } from "../../data/projects"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)

  return new ImageResponse(
    (
      <OgCard
        eyebrow={project ? `${tierMeta[project.tier].label} · Case study` : "Project"}
        title={project?.name ?? "Mathews Mwangi"}
        subtitle={project?.tagline ?? "Full-stack software engineer in Dubai, UAE"}
        chips={project?.stack ?? []}
      />
    ),
    size,
  )
}
