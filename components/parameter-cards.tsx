"use client"

import { motion } from "framer-motion"
import { Thermometer, Droplet, CloudRain } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { useSensorDatas } from "@/hooks/use-sensor-readings"

type Parameter = {
  id: string
  name: string
  value: number | null
  unit: string
  status: "normal" | "warning" | "critical"
  icon: React.ElementType
  color: string
  minThreshold: number
  maxThreshold: number
}

function determineStatus(
  value: number | null,
  minThreshold: number,
  maxThreshold: number
): "normal" | "warning" | "critical" {
  if (value === null) return "normal"
  if (value < minThreshold) {
    return "warning"
  }
  if (value > maxThreshold) {
    return "critical"
  }
  return "normal"
}

export function ParameterCards() {
  const { latestReading, loading, error } = useSensorDatas()

  const sensors: Parameter[] = [
    {
      id: "temperature",
      name: "Temperature",
      value: latestReading?.temperature ?? null,
      unit: "°C",
      status: determineStatus(latestReading?.temperature ?? null, 20, 28),
      icon: Thermometer,
      color: "from-yellow-500 to-amber-700",
      minThreshold: 20,
      maxThreshold: 28,
    },
    {
      id: "humidity",
      name: "Humidity",
      value: latestReading?.humidity ?? null,
      unit: "%",
      status: determineStatus(latestReading?.humidity ?? null, 50, 70),
      icon: Droplet,
      color: "from-purple-500 to-violet-700",
      minThreshold: 50,
      maxThreshold: 70,
    },
    {
      id: "rainfall",
      name: "Rainfall",
      value: latestReading?.rainfall ?? null,
      unit: "mm",
      status: determineStatus(latestReading?.rainfall ?? null, 0, 100),
      icon: CloudRain,
      color: "from-blue-500 to-indigo-700",
      minThreshold: 0,
      maxThreshold: 100,
    },
  ]

  const getStatusColor = (status: "normal" | "warning" | "critical") => {
    switch (status) {
      case "normal":
        return "bg-green-500"
      case "warning":
        return "bg-yellow-500"
      case "critical":
        return "bg-red-500"
      default:
        return "bg-green-500"
    }
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 },
  }

  if (loading) {
    return (
      <motion.div
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {[...Array(3)].map((_, i) => (
          <motion.div key={i} variants={item}>
            <Card className="overflow-hidden">
              <div className="h-1.5 bg-gray-300" />
              <CardContent className="p-4">
                <div className="h-4 bg-gray-200 rounded mb-3 w-3/4" />
                <div className="h-10 bg-gray-200 rounded mt-4" />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    )
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-600 text-sm">Error loading sensor data: {error}</p>
        <p className="text-red-500 text-xs mt-1">Make sure your Supabase connection is set up correctly.</p>
      </div>
    )
  }

  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {sensors.map((param) => (
        <div key={param.id}>
          <Card
            className={cn(
              "overflow-hidden transition-all hover:shadow-lg",
              param.status === "warning" && "border-yellow-500/50",
              param.status === "critical" && "border-red-500/50",
            )}
          >
            <div className={cn("h-1.5", getStatusColor(param.status))} />
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-base">{param.name}</h3>
                <div
                  className={cn(
                    "p-2 rounded-full bg-gradient-to-br",
                    param.color,
                    "text-white shadow-md",
                  )}
                >
                  <param.icon className="h-5 w-5" />
                </div>
              </div>

              <div className="flex items-baseline mb-3">
                <span
                  className={cn(
                    "text-3xl font-bold",
                    param.status === "warning" && "text-yellow-600",
                    param.status === "critical" && "text-red-600",
                    param.status === "normal" && "text-gray-900 dark:text-gray-100",
                  )}
                >
                  {param.value !== null ? param.value.toFixed(1) : "--"}
                </span>
                <span className="text-sm ml-2 text-muted-foreground">{param.unit}</span>
              </div>

              <div className="flex justify-between items-center text-xs text-muted-foreground">
                <span className="text-gray-600 dark:text-gray-400">
                  Range: {param.minThreshold} - {param.maxThreshold}
                </span>
                <div className="flex items-center gap-1">
                  <div className={cn("h-2 w-2 rounded-full", getStatusColor(param.status))} />
                  <span className="capitalize">{param.status}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  )
}
