"use client"

import { useEffect, useRef } from "react"
import { Sparkles } from "lucide-react"

export function AIOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    canvas.width = 400 * dpr
    canvas.height = 400 * dpr
    canvas.style.width = "400px"
    canvas.style.height = "400px"
    ctx.scale(dpr, dpr)

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      fadeSpeed: number
    }> = []

    // Create particles
    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2
      const distance = 80 + Math.random() * 60
      particles.push({
        x: 200 + Math.cos(angle) * distance,
        y: 200 + Math.sin(angle) * distance,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.3,
        fadeSpeed: Math.random() * 0.01 + 0.005,
      })
    }

    let animationId: number

    function animate() {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, 400, 400)

      // Update and draw particles
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        // Fade in and out
        particle.opacity += particle.fadeSpeed
        if (particle.opacity >= 0.8 || particle.opacity <= 0.2) {
          particle.fadeSpeed *= -1
        }

        // Keep particles in bounds
        const dx = particle.x - 200
        const dy = particle.y - 200
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance > 150 || distance < 60) {
          particle.vx *= -1
          particle.vy *= -1
        }

        // Draw particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(168, 85, 247, ${particle.opacity})`
        ctx.fill()

        // Draw glow
        const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.size * 3)
        gradient.addColorStop(0, `rgba(168, 85, 247, ${particle.opacity * 0.3})`)
        gradient.addColorStop(1, "rgba(168, 85, 247, 0)")
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2)
        ctx.fill()
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className="relative w-[400px] flex items-center justify-center h-[400px]">
      {/* Canvas for particles */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Main orb */}
      <div className="relative w-32 h-32">
        {/* Core orb */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 shadow-2xl animate-in zoom-in duration-700" />

        {/* Pulsing glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 blur-2xl opacity-50 animate-pulse" />

        {/* Shimmer effect */}
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>

        {/* Orbital rings */}
        <div className="absolute inset-0 animate-spin-slow">
          <div className="absolute top-0 left-1/2 w-1 h-1 -ml-0.5 rounded-full bg-purple-300 shadow-lg shadow-purple-300/50" />
        </div>
        <div
          className="absolute inset-0 animate-spin-slow"
          style={{ animationDirection: "reverse", animationDuration: "20s" }}
        >
          <div className="absolute bottom-0 left-1/2 w-1 h-1 -ml-0.5 rounded-full bg-purple-400 shadow-lg shadow-purple-400/50" />
        </div>

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
         </div>
      </div>

      {/* Floating sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-1 h-1 rounded-full bg-purple-400 animate-float"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-purple-300 animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/3 left-1/3 w-1 h-1 rounded-full bg-purple-500 animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 rounded-full bg-purple-400 animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>
    </div>
  )
}
