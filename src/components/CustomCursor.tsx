import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only on real desktops with a mouse
    if (window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches) return

    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0, raf: number

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX; mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = mouseX + 'px'
        dotRef.current.style.top = mouseY + 'px'
      }
    }
    const animate = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = ringX + 'px'
        ringRef.current.style.top = ringY + 'px'
      }
      raf = requestAnimationFrame(animate)
    }
    const onDown = () => {
      dotRef.current && (dotRef.current.style.transform = 'translate(-50%,-50%) scale(0.7)')
      ringRef.current && (ringRef.current.style.transform = 'translate(-50%,-50%) scale(1.5)')
    }
    const onUp = () => {
      dotRef.current && (dotRef.current.style.transform = 'translate(-50%,-50%) scale(1)')
      ringRef.current && (ringRef.current.style.transform = 'translate(-50%,-50%) scale(1)')
    }
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    raf = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Render null on touch devices at SSR/first paint
  if (typeof window !== 'undefined' &&
    (window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches)) return null

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
