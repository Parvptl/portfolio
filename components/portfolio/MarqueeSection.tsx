'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Terminal,
  Braces,
  Coffee,
  Database,
  Cpu,
  Zap,
  Network,
  Box,
  ShieldCheck,
  Flame,
  Layers,
  LineChart,
  ScanEye,
  TrendingUp,
  Smartphone,
  GitBranch,
  Camera,
  ScanSearch,
  ChartNoAxesColumn,
  Table,
  type LucideIcon,
} from 'lucide-react'

const row1: { label: string; icon: LucideIcon }[] = [
  { label: 'Python', icon: Terminal },
  { label: 'TypeScript', icon: Braces },
  { label: 'Java', icon: Coffee },
  { label: 'SQL', icon: Database },
  { label: 'C++', icon: Cpu },
  { label: 'FastAPI', icon: Zap },
  { label: 'REST API', icon: Network },
  { label: 'Docker', icon: Box },
  { label: 'Pydantic', icon: ShieldCheck },
  { label: 'PyTorch', icon: Flame },
  { label: 'Transformers', icon: Layers },
]

const row2: { label: string; icon: LucideIcon }[] = [
  { label: 'Scikit-Learn', icon: LineChart },
  { label: 'CNNs', icon: ScanEye },
  { label: 'XGBoost', icon: TrendingUp },
  { label: 'React Native', icon: Smartphone },
  { label: 'PostgreSQL', icon: Database },
  { label: 'Git', icon: GitBranch },
  { label: 'OpenCV', icon: Camera },
  { label: 'YOLO', icon: ScanSearch },
  { label: 'LightGBM', icon: ChartNoAxesColumn },
  { label: 'Pandas', icon: Table },
]

// Cycled so the strip reads as a colourful band rather than a row of flat boxes.
const gradients = [
  'linear-gradient(135deg, #2A0E33 0%, #B600A8 100%)',
  'linear-gradient(135deg, #18011F 0%, #7621B0 100%)',
  'linear-gradient(135deg, #3A1600 0%, #BE4C00 100%)',
  'linear-gradient(135deg, #0B1E3A 0%, #2E6FB7 100%)',
  'linear-gradient(135deg, #1A0F22 0%, #7621B0 60%, #BE4C00 100%)',
  'linear-gradient(135deg, #06231F 0%, #12856F 100%)',
]

function Tile({ label, icon: Icon, index }: { label: string; icon: LucideIcon; index: number }) {
  return (
    <div
      className="flex h-[16.875rem] w-[26.25rem] shrink-0 flex-col items-center justify-center gap-4 rounded-2xl border border-white/10"
      style={{ background: gradients[index % gradients.length] }}
    >
      <Icon className="h-10 w-10 text-white" strokeWidth={1.5} aria-hidden="true" />
      <span className="text-lg font-medium uppercase tracking-wide text-white">{label}</span>
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current
      if (!section) return

      const sectionTop = section.getBoundingClientRect().top + window.scrollY
      const value = (window.scrollY - sectionTop + window.innerHeight) * 0.3
      setOffset(value)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const tripledRow1 = [...row1, ...row1, ...row1]
  const tripledRow2 = [...row2, ...row2, ...row2]

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3"
          style={{ transform: `translateX(${offset - 200}px)`, willChange: 'transform' }}
        >
          {tripledRow1.map((item, i) => (
            <Tile key={`r1-${i}`} label={item.label} icon={item.icon} index={i % row1.length} />
          ))}
        </div>
        <div
          className="flex gap-3"
          style={{ transform: `translateX(${-(offset - 200)}px)`, willChange: 'transform' }}
        >
          {tripledRow2.map((item, i) => (
            <Tile
              key={`r2-${i}`}
              label={item.label}
              icon={item.icon}
              index={(i % row2.length) + 3}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
