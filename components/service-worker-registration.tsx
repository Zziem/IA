"use client"

import { useEffect } from "react"
import { registerServiceWorker } from "@/lib/register-sw"

export function ServiceWorkerRegistration() {
  useEffect(() => {
    // Register service worker after the page has loaded
    if (typeof window !== "undefined") {
      window.addEventListener("load", () => {
        registerServiceWorker()
      })
    }
  }, [])

  return null
}
