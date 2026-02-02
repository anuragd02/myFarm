"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { motion } from "framer-motion"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

type ParameterChartProps = {
  timeframe: "24h" | "7d" | "30d"
  parameterId: string
}

export function ParameterChart({ timeframe, parameterId }: ParameterChartProps) {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Skip chart generation for toggle parameters
  const isToggleParameter = parameterId === "growlight" || parameterId === "water-pump"

  // Generate random data based on parameter and timeframe
  useEffect(() => {
    if (isToggleParameter) {
      setLoading(false)
      return
    }

    setLoading(true)

    // Simulate API call delay
    setTimeout(() => {
      const generateData = () => {
        const now = new Date()
        const result = []

        let dataPoints = 24
        let timeIncrement = 60 * 60 * 1000 // 1 hour in ms

        if (timeframe === "7d") {
          dataPoints = 7
          timeIncrement = 24 * 60 * 60 * 1000 // 1 day in ms
        } else if (timeframe === "30d") {
          dataPoints = 30
          timeIncrement = 24 * 60 * 60 * 1000 // 1 day in ms
        }

        // Base values for different parameters
        let baseValue = 7.0
        let variance = 0.5
        let minValue = 0
        let maxValue = 14

        switch (parameterId) {
          case "ph":
            baseValue = 5.8
            variance = 0.5
            minValue = 0
            maxValue = 14
            break
          case "tds":
            baseValue = 850
            variance = 100
            minValue = 0
            maxValue = 1500
            break
          case "water-level":
            baseValue = 85
            variance = 10
            minValue = 0
            maxValue = 100
            break
          case "water-temp":
            baseValue = 24
            variance = 2
            minValue = 10
            maxValue = 40
            break
          case "air-temp":
            baseValue = 26
            variance = 3
            minValue = 10
            maxValue = 40
            break
          case "humidity":
            baseValue = 72
            variance = 15
            minValue = 0
            maxValue = 100
            break
        }

        for (let i = 0; i < dataPoints; i++) {
          const date = new Date(now.getTime() - (dataPoints - i) * timeIncrement)
          const value = baseValue + (Math.random() * 2 - 1) * variance

          result.push({
            date: date.toISOString(),
            value: Number(value.toFixed(1)),
            minValue,
            maxValue,
          })
        }

        return result
      }

      setData(generateData())
      setLoading(false)
    }, 1000)
  }, [timeframe, parameterId, isToggleParameter])

  if (isToggleParameter) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Historical data not available for this parameter</p>
        </CardContent>
      </Card>
    )
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <Skeleton className="h-[300px] w-full" />
        </CardContent>
      </Card>
    )
  }

  // Format date based on timeframe
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    if (timeframe === "24h") {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" })
    }
  }

  // Get color based on parameter
  const getColor = () => {
    switch (parameterId) {
      case "ph":
        return "#10b981"
      case "tds":
        return "#6366f1"
      case "water-level":
        return "#0ea5e9"
      case "water-temp":
        return "#f97316"
      case "air-temp":
        return "#f59e0b"
      case "humidity":
        return "#8b5cf6"
      default:
        return "#10b981"
    }
  }

  // Get domain for Y axis based on parameter
  const getYDomain = () => {
    if (data.length === 0) return [0, 100]

    const { minValue, maxValue } = data[0]
    return [minValue, maxValue]
  }

  // Generate equal interval ticks for Y axis
  const generateYAxisTicks = () => {
    if (data.length === 0) return [0, 25, 50, 75, 100]

    const { minValue, maxValue } = data[0]
    const range = maxValue - minValue
    const tickCount = 5
    const ticks = []

    for (let i = 0; i < tickCount; i++) {
      ticks.push(minValue + (range / (tickCount - 1)) * i)
    }

    return ticks
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <Card>
        <CardContent className="p-4">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 10 }} layout="horizontal">
              <defs>
                <linearGradient id={`color-${parameterId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={getColor()} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={getColor()} stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tick={{ fontSize: 12 }}
                stroke="currentColor"
                opacity={0.5}
                tickCount={6}
                interval="preserveStartEnd"
              />
              <YAxis
                domain={getYDomain()}
                tick={{ fontSize: 12 }}
                stroke="currentColor"
                opacity={0.5}
                ticks={generateYAxisTicks()}
                width={30}
                tickFormatter={(value) => value}
                orientation="left"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 15, 15, 0.8)",
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                  color: "#fff",
                }}
                labelFormatter={formatDate}
                formatter={(value: number) => [
                  value,
                  parameterId === "humidity" ? "%" : parameterId === "ph" ? "pH" : "",
                ]}
                position={{ x: 0, y: 0 }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={getColor()}
                fillOpacity={1}
                fill={`url(#color-${parameterId})`}
                strokeWidth={2}
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  )
}
