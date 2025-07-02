"use client"

export async function registerServiceWorker() {
  // Only register service worker in production or when explicitly enabled
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    console.log("Service Worker not supported")
    return null
  }

  // Skip registration in development unless explicitly enabled
  if (process.env.NODE_ENV === "development" && !process.env.NEXT_PUBLIC_ENABLE_SW) {
    console.log("Service Worker registration skipped in development")
    return null
  }

  try {
    const registration = await navigator.serviceWorker.register("/service-worker.js", {
      scope: "/",
    })

    console.log("Service Worker registered with scope:", registration.scope)

    // Handle updates
    registration.addEventListener("updatefound", () => {
      const newWorker = registration.installing
      if (newWorker) {
        newWorker.addEventListener("statechange", () => {
          if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
            // New content is available, prompt user to refresh
            if (confirm("New version available! Refresh to update?")) {
              window.location.reload()
            }
          }
        })
      }
    })

    return registration
  } catch (error) {
    console.error("Service Worker registration failed:", error)
    return null
  }
}

// Function to unregister service worker (useful for development)
export async function unregisterServiceWorker() {
  if ("serviceWorker" in navigator) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations()
      for (const registration of registrations) {
        await registration.unregister()
      }
      console.log("Service Worker unregistered")
    } catch (error) {
      console.error("Service Worker unregistration failed:", error)
    }
  }
}
