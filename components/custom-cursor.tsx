"use client"
import { useEffect, useState, useCallback } from "react"

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [trailPositions, setTrailPositions] = useState<Array<{ x: number; y: number }>>([])

  const updateMousePosition = useCallback((e: MouseEvent) => {
    const newPosition = { x: e.clientX, y: e.clientY }
    setMousePosition(newPosition)

    // Add trail effect
    setTrailPositions((prev) => {
      const newTrail = [newPosition, ...prev.slice(0, 4)]
      return newTrail
    })
  }, [])

  const handleMouseDown = useCallback(() => setIsClicking(true), [])
  const handleMouseUp = useCallback(() => setIsClicking(false), [])

  useEffect(() => {
    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)

    // More comprehensive selector for hoverable elements
    const addHoverListeners = () => {
      const hoverElements = document.querySelectorAll(
        'button, a, [role="button"], [role="link"], input, textarea, select, .cursor-pointer, [data-cursor="pointer"]',
      )

      hoverElements.forEach((el) => {
        el.addEventListener("mouseenter", handleMouseEnter)
        el.addEventListener("mouseleave", handleMouseLeave)
      })

      return hoverElements
    }

    // Initial setup
    let hoverElements = addHoverListeners()

    // Re-add listeners when DOM changes (for dynamic content)
    const observer = new MutationObserver(() => {
      // Remove old listeners
      hoverElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
      })
      // Add new listeners
      hoverElements = addHoverListeners()
    })

    observer.observe(document.body, { childList: true, subtree: true })

    window.addEventListener("mousemove", updateMousePosition)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)

    return () => {
      window.removeEventListener("mousemove", updateMousePosition)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      observer.disconnect()
      hoverElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
      })
    }
  }, [updateMousePosition, handleMouseDown, handleMouseUp])

  return (
    <>
      {/* Trail dots */}
      {trailPositions.map((pos, index) => (
        <div
          key={index}
          className="fixed top-0 left-0 pointer-events-none z-[9999]"
          style={{
            transform: `translate(${pos.x - 2}px, ${pos.y - 2}px)`,
            opacity: 0.3 - index * 0.06,
          }}
        >
          <div
            className="w-1 h-1 bg-indigo-400 dark:bg-indigo-300 rounded-full transition-opacity duration-100"
            style={{
              transform: `scale(${1 - index * 0.15})`,
            }}
          />
        </div>
      ))}

      {/* Main cursor dot */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-75 ease-out"
        style={{
          transform: `translate(${mousePosition.x - 6}px, ${mousePosition.y - 6}px) scale(${
            isClicking ? 0.8 : isHovering ? 1.8 : 1.2
          })`,
        }}
      >
        <div className="w-3 h-3 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 rounded-full shadow-lg" />
      </div>

      {/* Outer ring with glow */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9998] transition-all duration-150 ease-out"
        style={{
          transform: `translate(${mousePosition.x - 20}px, ${mousePosition.y - 20}px) scale(${
            isClicking ? 0.6 : isHovering ? 2 : 1
          })`,
          opacity: isHovering ? 0.9 : 0.4,
        }}
      >
        <div className="w-10 h-10 border-2 border-indigo-500/40 dark:border-indigo-400/40 rounded-full">
          <div className="w-full h-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-400/10 dark:to-purple-400/10 rounded-full blur-sm" />
        </div>
      </div>

      {/* Premium glow effect */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9997] transition-all duration-200 ease-out"
        style={{
          transform: `translate(${mousePosition.x - 30}px, ${mousePosition.y - 30}px) scale(${isHovering ? 1.5 : 0.8})`,
          opacity: isHovering ? 0.6 : 0.2,
        }}
      >
        <div className="w-15 h-15 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 dark:from-indigo-400/20 dark:to-purple-400/20 rounded-full blur-xl" />
      </div>
    </>
  )
}
