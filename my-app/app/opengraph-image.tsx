import { ImageResponse } from "next/og"
import { OgCard } from "@/lib/og"

export const alt = "Mathews Mwangi — Full-Stack Developer & AI Engineer in Dubai, UAE"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <OgCard
        eyebrow="Dubai, UAE · Nairobi, Kenya"
        title="Mathews Mwangi"
        subtitle="Full-stack developer & AI engineer — custom business software, dashboards and AI automation."
        chips={["Next.js", "React", "Go", "Claude AI", "PostgreSQL"]}
      />
    ),
    size,
  )
}
