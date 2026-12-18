import Image from "next/image"
import type { GalleryShot } from "../data/projects"

// CSS device mockups for raw screenshots. Shots that already include a device
// frame (shot.framed === true, e.g. Alebus) are rendered as-is.
// Sizes use percentages so the frames scale with their container.

export function LaptopFrame({ shot, alt, sizes }: { shot: GalleryShot; alt: string; sizes: string }) {
  if (shot.framed) {
    return (
      <Image
        src={shot.src}
        alt={alt}
        width={shot.w}
        height={shot.h}
        sizes={sizes}
        className="h-auto w-full [filter:drop-shadow(0_22px_30px_rgba(0,0,0,0.65))]"
      />
    )
  }
  return (
    <div className="w-full [filter:drop-shadow(0_22px_30px_rgba(0,0,0,0.65))]">
      {/* Lid + bezel */}
      <div className="rounded-t-[2.2%_3.5%] bg-[#1b1c1f] p-[1.6%] pb-[2.2%] ring-1 ring-white/10">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.6%] bg-black">
          <Image src={shot.src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        </div>
      </div>
      {/* Base */}
      <div className="relative -mx-[5%] h-0 rounded-b-[40%_100%] bg-gradient-to-b from-[#45474c] to-[#1d1e21] pb-[2.6%]">
        <span className="absolute left-1/2 top-0 h-[45%] w-[15%] -translate-x-1/2 rounded-b-md bg-[#17181a]" />
      </div>
    </div>
  )
}

export function PhoneFrame({ shot, alt, sizes }: { shot: GalleryShot; alt: string; sizes: string }) {
  if (shot.framed) {
    return (
      <Image
        src={shot.src}
        alt={alt}
        width={shot.w}
        height={shot.h}
        sizes={sizes}
        className="h-auto w-full [filter:drop-shadow(0_16px_22px_rgba(0,0,0,0.8))]"
      />
    )
  }
  return (
    <div className="relative w-full rounded-[13%/6%] bg-[#111214] p-[3.5%] pt-[7%] pb-[6%] shadow-[0_16px_28px_rgba(0,0,0,0.7)] ring-1 ring-white/15">
      {/* Speaker slit in the top bezel */}
      <span className="absolute left-1/2 top-[1.6%] h-[0.9%] w-[20%] -translate-x-1/2 rounded-full bg-[#2a2b2f]" />
      <div
        className="relative overflow-hidden rounded-[9%/4.2%] bg-black"
        style={{ aspectRatio: `${shot.w} / ${shot.h}` }}
      >
        <Image src={shot.src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  )
}

/** Laptop with a phone overlapping its bottom-right corner. */
export function DeviceComposite({
  desktop,
  mobile,
  name,
}: {
  desktop: GalleryShot
  mobile: GalleryShot
  name: string
}) {
  // Raw shots get CSS frames, which take slightly different proportions than baked-in mockups
  const raw = !desktop.framed || !mobile.framed
  return (
    <div className={`relative w-full ${raw ? "max-w-[480px] pb-[3%] pr-[2%]" : "max-w-[440px]"}`}>
      <div className={raw ? "w-[84%]" : "w-[88%]"}>
        <LaptopFrame shot={desktop} alt={`${name} — ${desktop.caption}`} sizes="(max-width: 1024px) 70vw, 400px" />
      </div>
      <div className={`absolute bottom-0 right-0 ${raw ? "w-[24%]" : "w-[30%]"}`}>
        <PhoneFrame shot={mobile} alt={`${name} — ${mobile.caption}`} sizes="(max-width: 1024px) 24vw, 130px" />
      </div>
    </div>
  )
}
