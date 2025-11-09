"use client"

import { useEffect, useRef, type ReactNode } from "react"

interface GlowingShadowProps {
  children: ReactNode
  glowColor?: string
  intensity?: number
}

export function GlowingShadow({
  children,
  glowColor = "rgba(255, 255, 255, 0.5)",
  intensity = 20
}: GlowingShadowProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const glow = glowRef.current

    if (!container || !glow) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      glow.style.left = `${x}px`
      glow.style.top = `${y}px`
    }

    container.addEventListener('mousemove', handleMouseMove)

    return () => {
      container.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative inline-block"
      style={{
        isolation: 'isolate',
      }}
    >
      <span
        ref={glowRef}
        className="absolute pointer-events-none opacity-0 transition-opacity duration-300"
        style={{
          width: `${intensity * 2}px`,
          height: `${intensity * 2}px`,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          transform: 'translate(-50%, -50%)',
          filter: `blur(${intensity}px)`,
          zIndex: -1,
        }}
      />
      <div
        className="relative z-10 glow-content"
        onMouseEnter={(e) => {
          const glow = e.currentTarget.parentElement?.querySelector('span')
          if (glow) {
            (glow as HTMLElement).style.opacity = '1'
          }
        }}
        onMouseLeave={(e) => {
          const glow = e.currentTarget.parentElement?.querySelector('span')
          if (glow) {
            (glow as HTMLElement).style.opacity = '0'
          }
        }}
      >
        {children}
      </div>
    </div>
  )
}
