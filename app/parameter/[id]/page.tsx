"use client"

import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, RefreshCw, Download, Mail, Power } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ParameterChart } from "@/components/parameter-chart"
import { ParameterInsights } from "@/components/parameter-insights"
import { BottomNavigation } from "@/components/bottom-navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { DashboardHeader } from "@/components/dashboard-header"
import { Switch } from "@/components/ui/switch"

export default function ParameterPage() {
  const params = useParams()
  const router = useRouter()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [isToggleOn, setIsToggleOn] = useState(false)

  const paramId = params.id as string

  // Map parameter IDs to their display names and units
  const parameterInfo: Record<
    string,
    { name: string; unit: string; color: string; value: number | string; status: string; isToggle?: boolean }
  > = {
    ph: { name: "pH Level", unit: "pH", color: "from-green-500 to-emerald-700", value: 5.8, status: "warning" },
    tds: { name: "TDS Level", unit: "ppm", color: "from-blue-500 to-indigo-700", value: 850, status: "normal" },
    "water-level": { name: "Water Level", unit: "%", color: "from-cyan-500 to-blue-700", value: 85, status: "normal" },
    "water-temp": {
      name: "Water Temp",
      unit: "°C",
      color: "from-orange-500 to-red-700",
      value: 28.5,
      status: "critical",
    },
    "air-temp": {
      name: "Air Temperature",
      unit: "°C",
      color: "from-yellow-500 to-amber-700",
      value: 26.2,
      status: "normal",
    },
    humidity: { name: "Air Humidity", unit: "%", color: "from-purple-500 to-violet-700", value: 72, status: "normal" },
    growlight: {
      name: "Grow Light",
      unit: "",
      color: "from-amber-400 to-yellow-600",
      value: "ON",
      status: "on",
      isToggle: true,
    },
    "water-pump": {
      name: "Water Pump",
      unit: "",
      color: "from-blue-400 to-blue-600",
      value: "OFF",
      status: "off",
      isToggle: true,
    },
  }

  const info = parameterInfo[paramId] || {
    name: "Unknown Parameter",
    unit: "",
    color: "from-gray-500 to-gray-700",
    value: 0,
    status: "normal",
  }

  // Set initial toggle state based on parameter status
  useState(() => {
    if (info.isToggle) {
      setIsToggleOn(info.status === "on")
    }
  })

  const handleRefresh = () => {
    setIsRefreshing(true)
    // Simulate data refresh
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1500)
  }

  const handleExport = (type: "email" | "download") => {
    setIsExporting(true)
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false)
      if (type === "email") {
        alert(`Data for ${info.name} has been sent to your email.`)
      } else {
        alert(`Data for ${info.name} has been downloaded.`)
      }
    }, 1000)
  }

  const handleToggleChange = (checked: boolean) => {
    setIsToggleOn(checked)
    // Here you would typically send a command to your device
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "bg-green-500"
      case "warning":
        return "bg-yellow-500"
      case "critical":
        return "bg-red-500"
      case "on":
        return "bg-green-500"
      case "off":
        return "bg-gray-400"
      default:
        return "bg-green-500"
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <main className="flex-1 container mx-auto px-4 py-6 pb-20">
        <div className="flex items-center mb-6">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="mr-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold tracking-tight">{info.name}</h1>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={handleRefresh} disabled={isRefreshing}>
              <RefreshCw className={cn("h-5 w-5", isRefreshing && "animate-spin")} />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" disabled={isExporting}>
                  <Download className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleExport("download")}>
                  <Download className="mr-2 h-4 w-4" />
                  <span>Download CSV</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport("email")}>
                  <Mail className="mr-2 h-4 w-4" />
                  <span>Email Report</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="grid gap-6">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {info.isToggle ? (
              <Card
                className={cn(
                  "p-6",
                  isToggleOn ? "bg-green-50 dark:bg-green-900/20" : "bg-gray-50 dark:bg-gray-800/20",
                )}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2
                      className={cn(
                        "text-4xl font-bold",
                        isToggleOn ? "text-green-600 dark:text-green-400" : "text-gray-500",
                      )}
                    >
                      {isToggleOn ? "ON" : "OFF"}
                    </h2>
                    <p className="text-sm opacity-90">Current Status</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">{isToggleOn ? "ON" : "OFF"}</span>
                    <Switch
                      checked={isToggleOn}
                      onCheckedChange={handleToggleChange}
                      className="data-[state=checked]:bg-green-500"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  {isToggleOn ? (
                    <div className="flex items-center text-green-600 dark:text-green-400 gap-2 text-sm">
                      <Power className="h-4 w-4" />
                      <span>Active since 08:30 AM</span>
                    </div>
                  ) : (
                    <div className="flex items-center text-gray-500 gap-2 text-sm">
                      <Power className="h-4 w-4" />
                      <span>Inactive since 06:45 PM</span>
                    </div>
                  )}
                </div>
              </Card>
            ) : (
              <Card
                className={cn(
                  "p-6 bg-gradient-to-br",
                  info.color,
                  "text-white",
                  info.status === "warning" && "animate-pulse-slow",
                  info.status === "critical" && "animate-pulse",
                )}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-4xl font-bold">{info.value}</h2>
                    <p className="text-sm opacity-90">{info.unit}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-90">Status</p>
                    <div className="flex items-center gap-2">
                      <span className={cn("h-3 w-3 rounded-full", getStatusColor(info.status))}></span>
                      <span className="font-medium capitalize">{info.status}</span>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </motion.div>

          {!info.isToggle && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-full"
            >
              <Tabs defaultValue="24h" className="mb-6">
                <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
                  <TabsTrigger value="24h">24 Hours</TabsTrigger>
                  <TabsTrigger value="7d">7 Days</TabsTrigger>
                  <TabsTrigger value="30d">30 Days</TabsTrigger>
                </TabsList>
                <TabsContent value="24h">
                  <ParameterChart timeframe="24h" parameterId={paramId} />
                </TabsContent>
                <TabsContent value="7d">
                  <ParameterChart timeframe="7d" parameterId={paramId} />
                </TabsContent>
                <TabsContent value="30d">
                  <ParameterChart timeframe="30d" parameterId={paramId} />
                </TabsContent>
              </Tabs>
            </motion.div>
          )}

          {!info.isToggle && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ParameterInsights parameterId={paramId} />
            </motion.div>
          )}
        </div>
      </main>
      {/* <BottomNavigation /> */}
    </div>
  )
}
