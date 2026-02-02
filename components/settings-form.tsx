"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/components/ui/use-toast"

export function SettingsForm() {
  const [phRange, setPhRange] = useState([6.0, 7.5])
  const [tdsRange, setTdsRange] = useState([700, 1000])
  const [waterTempRange, setWaterTempRange] = useState([18, 26])
  const [humidityRange, setHumidityRange] = useState([50, 70])
  const [airTempRange, setAirTempRange] = useState([20, 28])
  const [waterLevel, setWaterLevel] = useState(70)

  const [emailAlerts, setEmailAlerts] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [weeklyReports, setWeeklyReports] = useState(true)

  const handleSaveThresholds = () => {
    toast({
      title: "Thresholds saved",
      description: "Your parameter thresholds have been updated successfully.",
    })
  }

  const handleSaveNotifications = () => {
    toast({
      title: "Notification settings saved",
      description: "Your notification preferences have been updated successfully.",
    })
  }

  const handleSaveDevice = () => {
    toast({
      title: "Device settings saved",
      description: "Your device settings have been updated successfully.",
    })
  }

  // Custom dual range slider component that looks like the original but with two knobs
  const ImprovedSlider = ({
    value,
    onValueChange,
    min,
    max,
    step,
    className,
  }: {
    value: number[]
    onValueChange: (value: number[]) => void
    min: number
    max: number
    step: number
    className?: string
  }) => {
    return (
      <Slider
        value={value}
        onValueChange={onValueChange}
        max={max}
        min={min}
        step={step}
        className={className}
        // These styles ensure both thumbs are visible and circular
        classNameThumb="h-5 w-5 rounded-full border-2 border-primary bg-background shadow-sm"
      />
    )
  }

  return (
    <Tabs defaultValue="thresholds" className="w-full max-w-md mx-auto">
      <TabsList className="grid w-full grid-cols-3 mb-6">
        <TabsTrigger value="thresholds">Thresholds</TabsTrigger>
        <TabsTrigger value="notifications">Alerts</TabsTrigger>
        <TabsTrigger value="device">Device</TabsTrigger>
      </TabsList>

      <TabsContent value="thresholds">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Parameter Thresholds</CardTitle>
              <CardDescription>
                Set the minimum and maximum values for each parameter to receive alerts.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 px-3">
              {/* pH Level */}
              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-8 bg-green-500 rounded-full"></div>
                    <div>
                      <h3 className="font-medium text-sm">pH Level</h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-xs font-medium text-green-500">{phRange[0].toFixed(1)}</span>
                        <span className="text-xs">-</span>
                        <span className="text-xs font-medium text-green-500">{phRange[1].toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Badge variant="outline" className="text-xs bg-muted/50">
                      Normal: 6.0-7.5
                    </Badge>
                  </div>
                </div>
                <div className="pt-2 px-1">
                  <ImprovedSlider min={0} max={14} step={0.1} value={phRange} onValueChange={setPhRange} />
                  <div className="flex justify-between mt-1 text-[10px] text-muted-foreground">
                    <span>0</span>
                    <span>7</span>
                    <span>14</span>
                  </div>
                </div>
              </div>

              {/* TDS Level */}
              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
                    <div>
                      <h3 className="font-medium text-sm">TDS Level</h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-xs font-medium text-blue-500">{tdsRange[0]} ppm</span>
                        <span className="text-xs">-</span>
                        <span className="text-xs font-medium text-blue-500">{tdsRange[1]} ppm</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Badge variant="outline" className="text-xs bg-muted/50">
                      Normal: 700-1000
                    </Badge>
                  </div>
                </div>
                <div className="pt-2 px-1">
                  <ImprovedSlider min={0} max={1500} step={10} value={tdsRange} onValueChange={setTdsRange} />
                  <div className="flex justify-between mt-1 text-[10px] text-muted-foreground">
                    <span>0</span>
                    <span>750</span>
                    <span>1500</span>
                  </div>
                </div>
              </div>

              {/* Water Temperature */}
              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-8 bg-orange-500 rounded-full"></div>
                    <div>
                      <h3 className="font-medium text-sm">Water Temperature</h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-xs font-medium text-orange-500">{waterTempRange[0]}°C</span>
                        <span className="text-xs">-</span>
                        <span className="text-xs font-medium text-orange-500">{waterTempRange[1]}°C</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Badge variant="outline" className="text-xs bg-muted/50">
                      Normal: 18-26°C
                    </Badge>
                  </div>
                </div>
                <div className="pt-2 px-1">
                  <ImprovedSlider min={10} max={40} step={1} value={waterTempRange} onValueChange={setWaterTempRange} />
                  <div className="flex justify-between mt-1 text-[10px] text-muted-foreground">
                    <span>10°C</span>
                    <span>25°C</span>
                    <span>40°C</span>
                  </div>
                </div>
              </div>

              {/* Air Humidity */}
              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-8 bg-purple-500 rounded-full"></div>
                    <div>
                      <h3 className="font-medium text-sm">Air Humidity</h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-xs font-medium text-purple-500">{humidityRange[0]}%</span>
                        <span className="text-xs">-</span>
                        <span className="text-xs font-medium text-purple-500">{humidityRange[1]}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Badge variant="outline" className="text-xs bg-muted/50">
                      Normal: 50-70%
                    </Badge>
                  </div>
                </div>
                <div className="pt-2 px-1">
                  <ImprovedSlider min={0} max={100} step={1} value={humidityRange} onValueChange={setHumidityRange} />
                  <div className="flex justify-between mt-1 text-[10px] text-muted-foreground">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>

              {/* Air Temperature */}
              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-8 bg-yellow-500 rounded-full"></div>
                    <div>
                      <h3 className="font-medium text-sm">Air Temperature</h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-xs font-medium text-yellow-500">{airTempRange[0]}°C</span>
                        <span className="text-xs">-</span>
                        <span className="text-xs font-medium text-yellow-500">{airTempRange[1]}°C</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Badge variant="outline" className="text-xs bg-muted/50">
                      Normal: 20-28°C
                    </Badge>
                  </div>
                </div>
                <div className="pt-2 px-1">
                  <ImprovedSlider min={10} max={40} step={1} value={airTempRange} onValueChange={setAirTempRange} />
                  <div className="flex justify-between mt-1 text-[10px] text-muted-foreground">
                    <span>10°C</span>
                    <span>25°C</span>
                    <span>40°C</span>
                  </div>
                </div>
              </div>

              {/* Water Level - Single Slider */}
              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-8 bg-cyan-500 rounded-full"></div>
                    <div>
                      <h3 className="font-medium text-sm">Water Level</h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-xs font-medium text-cyan-500">Min {waterLevel}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Badge variant="outline" className="text-xs bg-muted/50">
                      Normal: &gt;70%
                    </Badge>
                  </div>
                </div>
                <div className="pt-2 px-1">
                  <Slider
                    min={0}
                    max={100}
                    step={5}
                    value={[waterLevel]}
                    onValueChange={(value) => setWaterLevel(value[0])}
                    classNameThumb="h-5 w-5 rounded-full border-2 border-primary bg-background shadow-sm"
                  />
                  <div className="flex justify-between mt-1 text-[10px] text-muted-foreground">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="px-3 pb-3">
              <Button className="w-full" onClick={handleSaveThresholds}>
                Save Thresholds
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </TabsContent>

      <TabsContent value="notifications">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure how you want to receive alerts about your system.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-3">
              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="email-alerts" className="text-sm font-medium">
                      Email Alerts
                    </Label>
                    <p className="text-xs text-muted-foreground">Receive alerts via email</p>
                  </div>
                  <Switch id="email-alerts" checked={emailAlerts} onCheckedChange={setEmailAlerts} />
                </div>
              </div>

              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="push-notifications" className="text-sm font-medium">
                      Push Notifications
                    </Label>
                    <p className="text-xs text-muted-foreground">Receive alerts on your device</p>
                  </div>
                  <Switch id="push-notifications" checked={pushNotifications} onCheckedChange={setPushNotifications} />
                </div>
              </div>

              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="weekly-reports" className="text-sm font-medium">
                      Weekly Reports
                    </Label>
                    <p className="text-xs text-muted-foreground">Receive a weekly summary report</p>
                  </div>
                  <Switch id="weekly-reports" checked={weeklyReports} onCheckedChange={setWeeklyReports} />
                </div>
              </div>

              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="space-y-2">
                  <Label htmlFor="refresh-rate" className="text-sm font-medium">
                    Data Refresh Rate
                  </Label>
                  <Select defaultValue="10min">
                    <SelectTrigger id="refresh-rate" className="text-xs">
                      <SelectValue placeholder="Select refresh rate" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="realtime">Real-time</SelectItem>
                      <SelectItem value="10min">Every 10 minutes</SelectItem>
                      <SelectItem value="30min">Every 30 minutes</SelectItem>
                      <SelectItem value="1hour">Hourly</SelectItem>
                      <SelectItem value="manual">Manual only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="space-y-2">
                  <Label htmlFor="export-format" className="text-sm font-medium">
                    Data Export Format
                  </Label>
                  <Select defaultValue="csv">
                    <SelectTrigger id="export-format" className="text-xs">
                      <SelectValue placeholder="Select export format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="pdf">PDF Report</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
            <CardFooter className="px-3 pb-3">
              <Button className="w-full" onClick={handleSaveNotifications}>
                Save Notification Settings
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </TabsContent>

      <TabsContent value="device">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Device Settings</CardTitle>
              <CardDescription>Manage your connected hydroponics device settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-3">
              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Device ID</Label>
                  <div className="flex gap-2">
                    <Input value="HG-12345" readOnly className="bg-muted text-xs" />
                    <Button variant="outline" size="sm">
                      Copy
                    </Button>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Device Name</Label>
                  <Input defaultValue="My Hydroponics System" className="text-xs" />
                </div>
              </div>

              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Device Location</Label>
                  <Input defaultValue="Indoor Garden" className="text-xs" />
                </div>
              </div>

              <div className="bg-card rounded-lg p-4 border shadow-sm">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Sync Status</Label>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    <span className="text-xs">Connected and syncing</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Last synced: 2 minutes ago</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3 px-3 pb-3">
              <Button className="w-full" onClick={handleSaveDevice}>
                Save Device Settings
              </Button>
              <Button variant="outline" className="w-full">
                Disconnect Device
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </TabsContent>
    </Tabs>
  )
}
