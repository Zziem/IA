"use client"

import { useState, useEffect, useCallback } from "react"
import { OfflineSync } from "@/lib/offline-sync"

export function useOfflineSync() {
  const [queueSize, setQueueSize] = useState(0)
  const [isOnline, setIsOnline] = useState(true)
  const [isSyncing, setIsSyncing] = useState(false)

  const offlineSync = OfflineSync.getInstance()

  const updateQueueSize = useCallback(() => {
    setQueueSize(offlineSync.getQueueSize())
  }, [offlineSync])

  useEffect(() => {
    // Check initial online status
    setIsOnline(navigator.onLine)
    updateQueueSize()

    const handleOnline = async () => {
      setIsOnline(true)
      if (offlineSync.getQueueSize() > 0) {
        setIsSyncing(true)
        try {
          await offlineSync.syncAll()
          updateQueueSize()
        } catch (error) {
          console.error("Sync failed:", error)
        } finally {
          setIsSyncing(false)
        }
      }
    }

    const handleOffline = () => {
      setIsOnline(false)
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [offlineSync, updateQueueSize])

  const addToQueue = useCallback(
    (type: string, data: any) => {
      const id = offlineSync.addToQueue(type, data)
      updateQueueSize()
      return id
    },
    [offlineSync, updateQueueSize],
  )

  const syncNow = useCallback(async () => {
    if (!isOnline) return

    setIsSyncing(true)
    try {
      await offlineSync.syncAll()
      updateQueueSize()
    } catch (error) {
      console.error("Manual sync failed:", error)
      throw error
    } finally {
      setIsSyncing(false)
    }
  }, [isOnline, offlineSync, updateQueueSize])

  const clearQueue = useCallback(() => {
    offlineSync.clearQueue()
    updateQueueSize()
  }, [offlineSync, updateQueueSize])

  return {
    queueSize,
    isOnline,
    isSyncing,
    addToQueue,
    syncNow,
    clearQueue,
  }
}
