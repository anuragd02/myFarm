"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"
import { Camera, Download, Play, Pause, Calendar, Save, RefreshCw } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { Switch } from "@/components/ui/switch"

export function GrowthTracking() {
  const [activeTab, setActiveTab] = useState("live")
  const [isLiveStreaming, setIsLiveStreaming] = useState(false)
  const [captureInterval, setCaptureInterval] = useState("1h")
  const [selectedCrop, setSelectedCrop] = useState("")
  const [notes, setNotes] = useState("")
  const [isGeneratingTimelapse, setIsGeneratingTimelapse] = useState(false)
  const [isAutoCapture, setIsAutoCapture] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Mock captured images
  const capturedImages = [
    {
      id: 1,
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Healthy%20Tomato.jpg-YF6BNUiDxBwZdhpl3kzCrZ9NHWwh7v.jpeg",
      date: "2023-04-15 09:30 AM",
      notes: "Seedlings sprouting well",
    },
    {
      id: 2,
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Healthy%20Tomato.jpg-YF6BNUiDxBwZdhpl3kzCrZ9NHWwh7v.jpeg",
      date: "2023-04-16 09:30 AM",
      notes: "First true leaves appearing",
    },
    {
      id: 3,
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Healthy%20Tomato.jpg-YF6BNUiDxBwZdhpl3kzCrZ9NHWwh7v.jpeg",
      date: "2023-04-17 09:30 AM",
      notes: "Plants growing steadily",
    },
    {
      id: 4,
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Healthy%20Tomato.jpg-YF6BNUiDxBwZdhpl3kzCrZ9NHWwh7v.jpeg",
      date: "2023-04-18 09:30 AM",
      notes: "Healthy growth continues",
    },
  ]

  const handleStartLiveStream = () => {
    setIsLiveStreaming(true)
    // In a real app, you would initialize the camera stream here
    toast({
      title: "Live stream started",
      description: "Camera feed is now active",
    })
  }

  const handleStopLiveStream = () => {
    setIsLiveStreaming(false)
    toast({
      title: "Live stream stopped",
      description: "Camera feed has been stopped",
    })
  }

  const handleCaptureImage = () => {
    // In a real app, you would capture an image from the video stream
    toast({
      title: "Image captured",
      description: "Plant image has been saved",
    })
  }

  const handleSaveNotes = () => {
    toast({
      title: "Notes saved",
      description: "Your observations have been recorded",
    })
  }

  const handleGenerateTimelapse = () => {
    setIsGeneratingTimelapse(true)
    // Simulate timelapse generation
    setTimeout(() => {
      setIsGeneratingTimelapse(false)
      toast({
        title: "Timelapse generated",
        description: "Your plant growth timelapse is ready to view",
      })
    }, 2000)
  }

  const handleExportTimelapse = () => {
    toast({
      title: "Timelapse exported",
      description: "Your timelapse has been downloaded",
    })
  }

  const handleToggleAutoCapture = (checked: boolean) => {
    setIsAutoCapture(checked)
    toast({
      title: checked ? "Auto capture enabled" : "Auto capture disabled",
      description: checked
        ? `Images will be captured every ${captureInterval}`
        : "Automatic image capture has been turned off",
    })
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="live">Live Feed</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="timelapse">Timelapse</TabsTrigger>
        </TabsList>

        <TabsContent value="live">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card>
              <CardHeader>
                <CardTitle>Live Plant Feed</CardTitle>
                <CardDescription>Monitor your plants in real-time and capture growth images</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative rounded-lg overflow-hidden bg-black aspect-video">
                  {isLiveStreaming ? (
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Camera className="h-16 w-16 text-muted-foreground opacity-20" />
                      <p className="absolute mt-24 text-muted-foreground">Camera feed not active</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 justify-between">
                  <div className="space-y-1">
                    <Label htmlFor="crop-type">Crop Type</Label>
                    <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                      <SelectTrigger id="crop-type" className="w-[180px]">
                        <SelectValue placeholder="Select crop" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tomato">Tomato</SelectItem>
                        <SelectItem value="lettuce">Lettuce</SelectItem>
                        <SelectItem value="basil">Basil</SelectItem>
                        <SelectItem value="cucumber">Cucumber</SelectItem>
                        <SelectItem value="spinach">Spinach</SelectItem>
                        <SelectItem value="strawberry">Strawberry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="capture-interval">Capture Interval</Label>
                    <div className="flex items-center gap-2">
                      <Select value={captureInterval} onValueChange={setCaptureInterval}>
                        <SelectTrigger id="capture-interval" className="w-[120px]">
                          <SelectValue placeholder="Select interval" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15m">15 minutes</SelectItem>
                          <SelectItem value="30m">30 minutes</SelectItem>
                          <SelectItem value="1h">1 hour</SelectItem>
                          <SelectItem value="3h">3 hours</SelectItem>
                          <SelectItem value="6h">6 hours</SelectItem>
                          <SelectItem value="12h">12 hours</SelectItem>
                          <SelectItem value="24h">24 hours</SelectItem>
                        </SelectContent>
                      </Select>
                      <div className="flex items-center gap-2">
                        <Switch id="auto-capture" checked={isAutoCapture} onCheckedChange={handleToggleAutoCapture} />
                        <Label htmlFor="auto-capture" className="text-xs">
                          Auto
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="notes">Growth Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Record your observations about plant growth..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="min-h-[100px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <Label className="text-sm">Recent Captures</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {capturedImages.slice(0, 4).map((image) => (
                        <div key={image.id} className="relative rounded-md overflow-hidden border aspect-square">
                          <img
                            src={image.url || "/placeholder.svg"}
                            alt={`Capture ${image.id}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-1 text-[10px]">
                            {new Date(image.date).toLocaleDateString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm">Growth Stats</Label>
                    <div className="rounded-md border p-3 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Growth Cycle:</span>
                        <span className="font-medium">Day 4 of 60</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Est. Height:</span>
                        <span className="font-medium">12.5 cm</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Growth Rate:</span>
                        <span className="font-medium">2.1 cm/day</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Health Score:</span>
                        <span className="font-medium text-green-500">92%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2">
                {isLiveStreaming ? (
                  <Button variant="destructive" onClick={handleStopLiveStream} className="flex-1">
                    <Pause className="mr-2 h-4 w-4" />
                    Stop Feed
                  </Button>
                ) : (
                  <Button onClick={handleStartLiveStream} className="flex-1">
                    <Play className="mr-2 h-4 w-4" />
                    Start Feed
                  </Button>
                )}
                <Button variant="outline" onClick={handleCaptureImage} disabled={!isLiveStreaming} className="flex-1">
                  <Camera className="mr-2 h-4 w-4" />
                  Capture
                </Button>
                <Button variant="outline" onClick={handleSaveNotes} disabled={!notes} className="flex-1">
                  <Save className="mr-2 h-4 w-4" />
                  Save Notes
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="history">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card>
              <CardHeader>
                <CardTitle>Growth History</CardTitle>
                <CardDescription>View your plant's growth journey over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3 justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="history-crop">Crop Type</Label>
                      <Select defaultValue="tomato">
                        <SelectTrigger id="history-crop" className="w-[180px]">
                          <SelectValue placeholder="Select crop" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tomato">Tomato</SelectItem>
                          <SelectItem value="lettuce">Lettuce</SelectItem>
                          <SelectItem value="basil">Basil</SelectItem>
                          <SelectItem value="cucumber">Cucumber</SelectItem>
                          <SelectItem value="spinach">Spinach</SelectItem>
                          <SelectItem value="strawberry">Strawberry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="growth-cycle">Growth Cycle</Label>
                      <Select defaultValue="current">
                        <SelectTrigger id="growth-cycle" className="w-[180px]">
                          <SelectValue placeholder="Select cycle" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="current">Current Cycle (Apr 2023)</SelectItem>
                          <SelectItem value="march2023">March 2023</SelectItem>
                          <SelectItem value="feb2023">February 2023</SelectItem>
                          <SelectItem value="jan2023">January 2023</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
                    {capturedImages.concat(capturedImages).map((image, index) => (
                      <div key={`${image.id}-${index}`} className="space-y-1">
                        <div className="relative rounded-md overflow-hidden border aspect-square">
                          <img
                            src={image.url || "/placeholder.svg"}
                            alt={`Growth ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-1 text-[10px]">
                            <div className="flex items-center justify-between">
                              <span>Day {index + 1}</span>
                              <span>{new Date(image.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground truncate" title={image.notes}>
                          {image.notes}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" className="gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>View Calendar</span>
                </Button>
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  <span>Export Data</span>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="timelapse">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card>
              <CardHeader>
                <CardTitle>Growth Timelapse</CardTitle>
                <CardDescription>Create and view timelapses of your plant's growth</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative rounded-lg overflow-hidden bg-black aspect-video">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="h-16 w-16 text-muted-foreground opacity-20" />
                    <p className="absolute mt-24 text-muted-foreground">Generate a timelapse to view</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 justify-between">
                  <div className="space-y-1">
                    <Label htmlFor="timelapse-crop">Crop Type</Label>
                    <Select defaultValue="tomato">
                      <SelectTrigger id="timelapse-crop" className="w-[180px]">
                        <SelectValue placeholder="Select crop" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tomato">Tomato</SelectItem>
                        <SelectItem value="lettuce">Lettuce</SelectItem>
                        <SelectItem value="basil">Basil</SelectItem>
                        <SelectItem value="cucumber">Cucumber</SelectItem>
                        <SelectItem value="spinach">Spinach</SelectItem>
                        <SelectItem value="strawberry">Strawberry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="timelapse-cycle">Growth Cycle</Label>
                    <Select defaultValue="current">
                      <SelectTrigger id="timelapse-cycle" className="w-[180px]">
                        <SelectValue placeholder="Select cycle" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="current">Current Cycle (Apr 2023)</SelectItem>
                        <SelectItem value="march2023">March 2023</SelectItem>
                        <SelectItem value="feb2023">February 2023</SelectItem>
                        <SelectItem value="jan2023">January 2023</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="timelapse-speed">Timelapse Speed</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger id="timelapse-speed">
                      <SelectValue placeholder="Select speed" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="slow">Slow (1 frame per second)</SelectItem>
                      <SelectItem value="medium">Medium (3 frames per second)</SelectItem>
                      <SelectItem value="fast">Fast (5 frames per second)</SelectItem>
                      <SelectItem value="veryfast">Very Fast (10 frames per second)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="timelapse-quality">Export Quality</Label>
                  <Select defaultValue="high">
                    <SelectTrigger id="timelapse-quality">
                      <SelectValue placeholder="Select quality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low (480p)</SelectItem>
                      <SelectItem value="medium">Medium (720p)</SelectItem>
                      <SelectItem value="high">High (1080p)</SelectItem>
                      <SelectItem value="veryhigh">Very High (4K)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2">
                <Button onClick={handleGenerateTimelapse} disabled={isGeneratingTimelapse} className="flex-1">
                  {isGeneratingTimelapse ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Generate Timelapse
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={handleExportTimelapse} className="flex-1">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
