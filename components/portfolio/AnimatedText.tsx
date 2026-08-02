'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
  style?: React.CSSProperties
}

function Char({
  char,
  progress,
  range,
}: {
  char: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <span className="relative">
      <span className="invisible">{char}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  )
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  // Split on words so the browser keeps real break opportunities between them.
  // Animating raw characters directly would make the whole paragraph one
  // unbreakable run that overflows its container instead of wrapping.
  const words = text.split(' ')
  const totalChars = text.length
  let charIndex = 0

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wordIdx) => {
        const wordStart = charIndex
        charIndex += word.length + 1 // +1 for the space that followed it

        return (
          <span key={wordIdx}>
            <span className="inline-block">
              {word.split('').map((char, i) => {
                const start = (wordStart + i) / totalChars
                const end = (wordStart + i + 1) / totalChars
                return (
                  <Char key={i} char={char} progress={scrollYProgress} range={[start, end]} />
                )
              })}
            </span>
            {wordIdx < words.length - 1 ? ' ' : null}
          </span>
        )
      })}
    </p>
  )
}
