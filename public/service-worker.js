const CACHE_NAME = "ghana-apprenticeship-v1"

// Assets to cache on install
const STATIC_ASSETS = [
  "/",
  "/offline.html",
  "/manifest.json",
  "/dashboard",
  "/dashboard/apprenticeships",
  "/dashboard/jobs",
  "/dashboard/digital-skills",
]

// Install event - cache static assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS)
    }),
  )
  // Activate immediately
  self.skipWaiting()
})

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.filter((cacheName) => cacheName !== CACHE_NAME).map((cacheName) => caches.delete(cacheName)),
      )
    }),
  )
  // Take control of all clients
  self.clients.claim()
})

// Fetch event - serve from cache or network
self.addEventListener("fetch", (event) => {
  // Skip non-GET requests
  if (event.request.method !== "GET") return

  // Skip browser extensions and chrome-extension requests
  const url = new URL(event.request.url)
  if (
    !url.protocol.startsWith("http") ||
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/_next/webpack-hmr")
  ) {
    return
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Return cached response if available
      if (cachedResponse) {
        // Fetch from network in the background to update cache
        event.waitUntil(
          fetch(event.request)
            .then((response) => {
              // Only cache successful responses
              if (response.ok) {
                const responseToCache = response.clone()
                caches.open(CACHE_NAME).then((cache) => {
                  cache.put(event.request, responseToCache)
                })
              }
              return response
            })
            .catch(() => {
              // Network fetch failed, but we already have a cached response
            }),
        )
        return cachedResponse
      }

      // No cached response, try network
      return fetch(event.request)
        .then((response) => {
          // Only cache successful responses
          if (!response || !response.ok) {
            return response
          }

          // Clone the response to cache it and return it
          const responseToCache = response.clone()
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache)
          })
          return response
        })
        .catch(() => {
          // Network fetch failed, return offline page for navigation requests
          if (event.request.mode === "navigate") {
            return caches.match("/offline.html")
          }

          // For image requests, return a placeholder
          if (event.request.destination === "image") {
            return new Response(
              '<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#eee"/><text x="200" y="150" font-family="Arial" font-size="20" text-anchor="middle" fill="#999">Image Unavailable</text></svg>',
              {
                headers: {
                  "Content-Type": "image/svg+xml",
                },
              },
            )
          }

          // For other assets, return an empty response
          return new Response("", {
            status: 408,
            statusText: "Request timed out.",
          })
        })
    }),
  )
})

// Handle background sync
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-data") {
    event.waitUntil(syncData())
  }
})

// Function to sync data
async function syncData() {
  try {
    // Get data from IndexedDB or localStorage
    const syncQueue = localStorage.getItem("offline_sync_queue")

    if (syncQueue) {
      const queue = JSON.parse(syncQueue)

      // Process each item in the queue
      for (const item of queue) {
        try {
          // Send data to server
          const response = await fetch("/api/sync", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(item),
          })

          if (response.ok) {
            // Remove from queue if successful
            const updatedQueue = queue.filter((queueItem) => queueItem.id !== item.id)
            localStorage.setItem("offline_sync_queue", JSON.stringify(updatedQueue))
          }
        } catch (error) {
          console.error("Error syncing item:", error)
        }
      }
    }
  } catch (error) {
    console.error("Error in syncData:", error)
  }
}

// Handle push notifications
self.addEventListener("push", (event) => {
  if (!event.data) return

  try {
    const data = event.data.json()

    const options = {
      body: data.body || "New notification",
      icon: data.icon || "/icons/icon-192x192.png",
      badge: data.badge || "/icons/badge-72x72.png",
      data: data.data || {},
    }

    event.waitUntil(self.registration.showNotification(data.title || "Ghana Apprenticeship", options))
  } catch (error) {
    console.error("Error showing notification:", error)

    // Show a basic notification as fallback
    event.waitUntil(
      self.registration.showNotification("New Notification", {
        body: "You have a new notification",
        icon: "/icons/icon-192x192.png",
      }),
    )
  }
})

// Handle notification click
self.addEventListener("notificationclick", (event) => {
  event.notification.close()

  // Navigate to a specific URL when notification is clicked
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((clientList) => {
      // Check if a window is already open
      for (const client of clientList) {
        if (client.url.includes("/dashboard") && "focus" in client) {
          return client.focus()
        }
      }

      // If no window is open, open a new one
      if (self.clients.openWindow) {
        return self.clients.openWindow("/dashboard")
      }
    }),
  )
})
