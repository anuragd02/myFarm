"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { motion } from "framer-motion"
import { Calendar, Clock } from "lucide-react"

type PlantImage = {
  url: string
  pathname: string
  downloadUrl: string
  uploadedAt: string
}

export function PlantHistory() {
  const [images, setImages] = useState<Record<string, PlantImage[]>>({})
  const [loading, setLoading] = useState(true)
  const [selectedPlant, setSelectedPlant] = useState<string>("all")

  useEffect(() => {
    async function fetchImages() {
      try {
        const response = await fetch("/api/images?prefix=plants")
        const data = await response.json()

        if (data.success) {
          // Group images by plant type
          const groupedImages: Record<string, PlantImage[]> = { all: [] }

          data.images.forEach((image: PlantImage) => {
            // Extract plant type from pathname (e.g., plants/tomato/image.jpg)
            const pathParts = image.pathname.split("/")
            const plantType = pathParts.length > 1 ? pathParts[1] : "unknown"

            if (!groupedImages[plantType]) {
              groupedImages[plantType] = []
            }

            // Add to specific plant type group
            groupedImages[plantType].push({
              ...image,
              uploadedAt: new Date(image.uploadedAt).toLocaleString(),
            })

            // Also add to 'all' group
            groupedImages.all.push({
              ...image,
              uploadedAt: new Date(image.uploadedAt).toLocaleString(),
            })
          })

          // Sort images by upload date (newest first)
          Object.keys(groupedImages).forEach((key) => {
            groupedImages[key].sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
          })

          setImages(groupedImages)
        }
      } catch (error) {
        console.error("Error fetching images:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchImages()
  }, [])

  const plantTypes = Object.keys(images).filter((type) => type !== "all")

  return (
    <Card>
      <CardHeader>
        <CardTitle>Plant History</CardTitle>
        <CardDescription>View your plant diagnosis history</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <div className="grid grid-cols-2 gap-4">
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-40 w-full" />
            </div>
          </div>
        ) : (
          <>
            <Tabs defaultValue="all" onValueChange={setSelectedPlant}>
              <TabsList className="mb-4 flex flex-wrap">
                <TabsTrigger value="all">All Plants</TabsTrigger>
                {plantTypes.map((type) => (
                  <TabsTrigger key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </TabsTrigger>
                ))}
              </TabsList>

              {Object.keys(images).map((plantType) => (
                <TabsContent key={plantType} value={plantType}>
                  {images[plantType]?.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {images[plantType].map((image, index) => (
                        <motion.div
                          key={image.url}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="group"
                        >
                          <div className="relative rounded-lg overflow-hidden border aspect-square">
                            <img
                              src={image.url || "/placeholder.svg"}
                              alt={`Plant image ${index + 1}`}
                              className="w-full h-full object-cover transition-transform group-hover:scale-105"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2 text-xs">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                <span>{new Date(image.uploadedAt).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{new Date(image.uploadedAt).toLocaleTimeString()}</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">No images found for this plant type</div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </>
        )}
      </CardContent>
    </Card>
  )
}
