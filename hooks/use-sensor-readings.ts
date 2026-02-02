"use client"

import { useEffect, useState } from "react"
import { supabase, type SensorData } from "@/lib/supabase"

export function useSensorDatas() {
  const [latestReading, setLatestReading] = useState<SensorData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null);
  console.log("latest readings", latestReading, loading, error)

  useEffect(() => {
    let isMounted = true
    
    // Subscribe to real-time updates using Postgres Changes
    const channel = supabase
      .channel("schema-db-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "sensor_data",
        },
        (payload) => {
          if (isMounted) {
            const newReading = (payload.new ?? null) as SensorData | null
            console.log("new data", newReading);
            if (newReading) setLatestReading(newReading)
          }
        }
      )
      .subscribe((status) => {
        console.log("channel status", status)
      })

    // Initial fetch of the latest reading
    const fetchInitialReading = async () => {
      try {
        setLoading(true)
        const { data, error: fetchError } = await supabase
          .from("sensor_data")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(1);

        console.log("data in initial load", data, fetchError)
        if (fetchError) throw fetchError

        if (isMounted && data && data.length > 0) {
          setLatestReading(data[0])
        }
      } catch (err) {
        console.log("Error", err);
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Failed to fetch readings")
        }
      } finally {
        // Basic diagnostics: ensure client looks correct in runtime
        try {
          // eslint-disable-next-line no-console
          console.log("supabase client ok:", typeof supabase === "object" && typeof supabase.from === "function")
        } catch (e) {
          // ignore diagnostics
        }

        setLoading(false)
      }
    }

    fetchInitialReading()

    return () => {
        console.log("cleaning up")
      isMounted = false
      channel.unsubscribe()
    }
  }, [])

  return {
    latestReading,
    loading,
    error,
  }
}
