import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 })
  const rafRef = useRef<number>()

  useEffect(() => {
    if (window.innerWidth < 1024) return

    const onMove = (e: MouseEvent) => { posRef.current.x = e.clientX; posRef.current.y = e.clientY }

    const loop = () => {
      const { x, y } = posRef.current
      posRef.current.rx += (x - posRef.current.rx) * 0.12
      posRef.current.ry += (y - posRef.current.ry) * 0.12

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${posRef.current.rx}px, ${posRef.current.ry}px) translate(-50%, -50%)`
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    const onEnter = () => { dotRef.current && (dotRef.current.style.opacity = '1'); ringRef.current && (ringRef.current.style.opacity = '1') }
    const onLeave = () => { dotRef.current && (dotRef.current.style.opacity = '0'); ringRef.current && (ringRef.current.style.opacity = '0') }
    const onDown = () => {
      if (dotRef.current) { dotRef.current.style.width = '14px'; dotRef.current.style.height = '14px' }
      if (ringRef.current) { ringRef.current.style.width = '28px'; ringRef.current.style.height = '28px' }
    }
    const onUp = () => {
      if (dotRef.current) { dotRef.current.style.width = '8px'; dotRef.current.style.height = '8px' }
      if (ringRef.current) { ringRef.current.style.width = '38px'; ringRef.current.style.height = '38px' }
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseenter', onEnter)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0, transition: 'width 0.15s, height 0.15s, opacity 0.2s' }} />
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0, transition: 'width 0.2s, height 0.2s, opacity 0.2s' }} />
    </>
  )
}
