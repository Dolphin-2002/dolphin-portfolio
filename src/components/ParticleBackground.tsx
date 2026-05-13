import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  radius: number
  opacity: number
  twinkle: number
  drift: number
  color: string
}

function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)
  const starsRef = useRef<Star[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * pixelRatio
      canvas.height = window.innerHeight * pixelRatio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const createStars = () => {
      const starCount = Math.min(320, Math.max(150, Math.floor(window.innerWidth / 5)))
      starsRef.current = Array.from({ length: starCount }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.7 + 0.35,
        opacity: Math.random() * 0.7 + 0.25,
        twinkle: Math.random() * Math.PI * 2,
        drift: Math.random() * 0.16 + 0.02,
        color: Math.random() > 0.72 ? '#fde68a' : Math.random() > 0.45 ? '#bae6fd' : '#f8fafc'
      }))
    }

    const drawBackground = (width: number, height: number) => {
      const gradient = context.createLinearGradient(0, 0, width, height)
      gradient.addColorStop(0, '#020617')
      gradient.addColorStop(0.34, '#120b24')
      gradient.addColorStop(0.68, '#06131f')
      gradient.addColorStop(1, '#180c10')
      context.fillStyle = gradient
      context.fillRect(0, 0, width, height)
    }

    const drawStars = (time: number, width: number, height: number) => {
      starsRef.current.forEach((star) => {
        const parallaxX = mouseRef.current.x * star.drift
        const parallaxY = mouseRef.current.y * star.drift
        const flicker = prefersReducedMotion ? 1 : 0.65 + Math.sin(time * 0.0015 + star.twinkle) * 0.35
        const x = (star.x + parallaxX + width) % width
        const y = (star.y + parallaxY + height) % height

        context.beginPath()
        context.arc(x, y, star.radius, 0, Math.PI * 2)
        context.fillStyle = star.color
        context.globalAlpha = star.opacity * flicker
        context.fill()
      })
      context.globalAlpha = 1
    }

    const drawComet = (time: number, width: number, height: number) => {
      if (prefersReducedMotion) return

      const progress = (time * 0.00006) % 1
      const x = width * (0.08 + progress * 0.84)
      const y = height * (0.1 + progress * 0.22)

      const trail = context.createLinearGradient(x - 90, y - 32, x, y)
      trail.addColorStop(0, 'rgba(248, 250, 252, 0)')
      trail.addColorStop(1, 'rgba(253, 230, 138, 0.75)')

      context.beginPath()
      context.moveTo(x - 90, y - 32)
      context.lineTo(x, y)
      context.strokeStyle = trail
      context.lineWidth = 2
      context.stroke()
    }

    const render = (time = 0) => {
      const width = window.innerWidth
      const height = window.innerHeight

      drawBackground(width, height)
      drawStars(time, width, height)
      drawComet(time, width, height)

      if (!prefersReducedMotion) {
        animationRef.current = requestAnimationFrame(render)
      }
    }

    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 24,
        y: (event.clientY / window.innerHeight - 0.5) * 24
      }
    }

    const handleResize = () => {
      resizeCanvas()
      createStars()
      render()
    }

    resizeCanvas()
    createStars()
    render()

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <motion.canvas
      ref={canvasRef}
      className="cosmic-background"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    />
  )
}

export default ParticleBackground
