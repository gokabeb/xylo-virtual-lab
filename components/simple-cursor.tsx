"use client"
import { useEffect, useState } from "react"

export function SimpleCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseMove = (e: MouseEvent) => {
      updatePosition(e)
    }

    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    // Check if cursor is over a menu item
    const checkMenuHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const menuItem = target.closest('[data-menu-item]')
      setIsVisible(!menuItem)
    }

    document.addEventListener("mousemove", (e) => {
      updatePosition(e)
      checkMenuHover(e)
    })
    document.addEventListener("mouseenter", handleMouseEnter)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseenter", handleMouseEnter)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      className="fixed pointer-events-none z-[9999] transition-none"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div className="w-2 h-2 bg-indigo-500 rounded-full shadow-lg" />
    </div>
  )
}
