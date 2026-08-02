'use client'

import { useEffect, useRef, useState } from 'react'
import { User } from 'lucide-react'

/**
 * Hero centerpiece. Drop a cutout PNG (transparent background works best, so it
 * overlaps the heading like the reference) at public/hero-portrait.png.
 * Until that file exists the gradient card below renders instead.
 */
export default function HeroPortrait() {
  const imgRef = useRef<HTMLImageElement>(null)
  const [failed, setFailed] = useState(false)

  // The image can finish (and 404) before hydration attaches onError, so also
  // check the decoded size once on mount.
  useEffect(() => {
    const img = imgRef.current
    if (img?.complete && img.naturalWidth === 0) {
      setFailed(true)
    }
  }, [])

  if (failed) {
    return (
      <div
        className="flex aspect-[4/5] w-full select-none items-center justify-center rounded-[40px] border border-white/10"
        style={{
          background: 'linear-gradient(160deg, #1A0F22 0%, #2A0E33 45%, #3A1600 100%)',
        }}
      >
        <User className="h-1/3 w-1/3 text-[#D7E2EA]/40" strokeWidth={1} aria-hidden="true" />
      </div>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src="/hero-portrait.png"
      alt="Parv Patel"
      className="w-full select-none [filter:drop-shadow(0_25px_45px_rgba(0,0,0,0.65))]"
      draggable={false}
      onError={() => setFailed(true)}
    />
  )
}
