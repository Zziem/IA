"use client"
import { useEffect } from "react"

export function useKeyboardFocus() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Handle escape key to close modals/dropdowns
      if (e.key === "Escape") {
        const activeElement = document.activeElement as HTMLElement
        if (activeElement && activeElement.blur) {
          activeElement.blur()
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])
}

export function KeyboardFocusManager() {
  useEffect(() => {
    // Add keyboard navigation support
    const handleKeyDown = (event: KeyboardEvent) => {
      // Skip to main content with Alt+M
      if (event.altKey && event.key === "m") {
        event.preventDefault()
        const main = document.querySelector("main")
        if (main) {
          main.focus()
        }
      }

      // Skip to navigation with Alt+N
      if (event.altKey && event.key === "n") {
        event.preventDefault()
        const nav = document.querySelector("nav")
        if (nav) {
          nav.focus()
        }
      }

      // Add keyboard navigation styles
      if (event.key === "Tab") {
        document.body.classList.add("keyboard-navigation")
      }
    }

    const handleMouseDown = () => {
      document.body.classList.remove("keyboard-navigation")
    }

    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("mousedown", handleMouseDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("mousedown", handleMouseDown)
    }
  }, [])

  return null
}

export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50"
    >
      Skip to main content
    </a>
  )
}
