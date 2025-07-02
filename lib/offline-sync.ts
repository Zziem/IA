"use client"

export interface OfflineData {
  id: string
  type: string
  data: any
  timestamp: number
}

export class OfflineSync {
  private static instance: OfflineSync
  private queue: OfflineData[] = []
  private readonly STORAGE_KEY = "offline_sync_queue"

  private constructor() {
    this.loadQueue()
  }

  static getInstance(): OfflineSync {
    if (!OfflineSync.instance) {
      OfflineSync.instance = new OfflineSync()
    }
    return OfflineSync.instance
  }

  private loadQueue(): void {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(this.STORAGE_KEY)
        if (stored) {
          this.queue = JSON.parse(stored)
        }
      } catch (error) {
        console.error("Error loading offline queue:", error)
        this.queue = []
      }
    }
  }

  private saveQueue(): void {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.queue))
      } catch (error) {
        console.error("Error saving offline queue:", error)
      }
    }
  }

  addToQueue(type: string, data: any): string {
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const item: OfflineData = {
      id,
      type,
      data,
      timestamp: Date.now(),
    }

    this.queue.push(item)
    this.saveQueue()
    return id
  }

  removeFromQueue(id: string): void {
    this.queue = this.queue.filter((item) => item.id !== id)
    this.saveQueue()
  }

  getQueue(): OfflineData[] {
    return [...this.queue]
  }

  async syncAll(): Promise<void> {
    if (!navigator.onLine) {
      console.log("Cannot sync while offline")
      return
    }

    const itemsToSync = [...this.queue]

    for (const item of itemsToSync) {
      try {
        await this.syncItem(item)
        this.removeFromQueue(item.id)
      } catch (error) {
        console.error(`Failed to sync item ${item.id}:`, error)
      }
    }
  }

  private async syncItem(item: OfflineData): Promise<void> {
    // Simulate API call - replace with actual API endpoints
    const response = await fetch("/api/sync", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(item),
    })

    if (!response.ok) {
      throw new Error(`Sync failed: ${response.statusText}`)
    }
  }

  clearQueue(): void {
    this.queue = []
    this.saveQueue()
  }

  getQueueSize(): number {
    return this.queue.length
  }
}
