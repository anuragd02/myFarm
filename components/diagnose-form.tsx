"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Camera, Upload, Loader2, Check, X, Save, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { uploadImage } from "@/lib/blob-utils"
import { toast } from "@/components/ui/use-toast"

export function DiagnoseForm() {
  const [selectedPlant, setSelectedPlant] = useState<string>("")
  const [imageUploaded, setImageUploaded] = useState<boolean>(false)
  const [imageUrl, setImageUrl] = useState<string>("")
  const [isUploading, setIsUploading] = useState<boolean>(false)
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false)
  const [diagnosisResult, setDiagnosisResult] = useState<null | {
    status: "healthy" | "diseased"
    disease?: string
    confidence: number
    causes?: string[]
    remedies?: string[]
    prevention?: string[]
  }>(null)
  const [activeTab, setActiveTab] = useState<string>("upload")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    try {
      const result = await uploadImage(file, `plants/${selectedPlant || "unknown"}`)
      if (result.success && result.url) {
        setImageUrl(result.url)
        setImageUploaded(true)
        toast({
          title: "Image uploaded",
          description: "Your plant image has been uploaded successfully.",
        })
      } else {
        toast({
          title: "Upload failed",
          description: "There was an error uploading your image. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error uploading image:", error)
      toast({
        title: "Upload failed",
        description: "There was an error uploading your image. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
    }
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  const handleImageUpload = () => {
    triggerFileInput()
  }

  const handleAnalyze = () => {
    if (!selectedPlant || !imageUploaded) return

    setIsAnalyzing(true)

    // Simulate API call delay
    setTimeout(() => {
      setIsAnalyzing(false)

      // Mock diagnosis result
      if (selectedPlant === "tomato") {
        setDiagnosisResult({
          status: "diseased",
          disease: "Early Blight",
          confidence: 92,
          causes: [
            "Fungal infection (Alternaria solani)",
            "Warm, humid conditions",
            "Poor air circulation",
            "Splashing water spreading spores",
          ],
          remedies: [
            "Remove and destroy affected leaves",
            "Apply organic fungicide",
            "Improve air circulation",
            "Water at the base of plants, not on leaves",
          ],
          prevention: [
            "Rotate crops annually",
            "Use disease-resistant varieties",
            "Mulch around plants to prevent soil splash",
            "Maintain proper plant spacing",
          ],
        })
      } else {
        setDiagnosisResult({
          status: "healthy",
          confidence: 96,
        })
      }
    }, 2000)
  }

  const resetForm = () => {
    setImageUploaded(false)
    setImageUrl("")
    setDiagnosisResult(null)
    setSelectedPlant("")
    setActiveTab("upload")
  }

  const saveDiagnosis = () => {
    // Simulate saving diagnosis
    setTimeout(() => {
      toast({
        title: "Diagnosis saved",
        description: "Your plant diagnosis has been saved to history.",
      })
    }, 500)
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="upload">Diagnose</TabsTrigger>
          <TabsTrigger value="reference">Reference Images</TabsTrigger>
        </TabsList>

        <TabsContent value="upload">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card>
              <CardHeader>
                <CardTitle>Plant Diagnosis</CardTitle>
                <CardDescription>Upload a photo of your plant to diagnose potential issues</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="plant-type">Plant Type</Label>
                  <Select value={selectedPlant} onValueChange={setSelectedPlant}>
                    <SelectTrigger id="plant-type">
                      <SelectValue placeholder="Select plant type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lettuce">Lettuce</SelectItem>
                      <SelectItem value="basil">Basil</SelectItem>
                      <SelectItem value="spinach">Spinach</SelectItem>
                      <SelectItem value="tomato">Tomato</SelectItem>
                      <SelectItem value="cucumber">Cucumber</SelectItem>
                      <SelectItem value="strawberry">Strawberry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {!imageUploaded ? (
                  <div className="grid gap-4 mt-4">
                    <div className="border-2 border-dashed rounded-lg p-4 sm:p-8 text-center max-w-md mx-auto">
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground" />
                        <h3 className="font-medium text-sm sm:text-base">Upload Plant Image</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          Take a clear photo of the affected area
                        </p>
                      </div>
                      <div className="flex justify-center gap-2 sm:gap-4 mt-4 sm:mt-6">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            onClick={handleImageUpload}
                            className="gap-2 text-xs sm:text-sm"
                            disabled={isUploading}
                          >
                            {isUploading ? (
                              <>
                                <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 animate-spin" />
                                <span>Uploading...</span>
                              </>
                            ) : (
                              <>
                                <Upload className="h-3 w-3 sm:h-4 sm:w-4" />
                                <span>Upload Image</span>
                              </>
                            )}
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            onClick={handleImageUpload}
                            variant="outline"
                            className="gap-2 text-xs sm:text-sm"
                            disabled={isUploading}
                          >
                            <Camera className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span>Take Photo</span>
                          </Button>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4">
                    <div className="relative rounded-lg overflow-hidden">
                      <img
                        src={imageUrl || "/placeholder.svg?height=300&width=500"}
                        alt="Plant image"
                        className="w-full h-64 object-cover"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm"
                        onClick={() => setImageUploaded(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    {!diagnosisResult && (
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          className="w-full mt-4"
                          onClick={handleAnalyze}
                          disabled={isAnalyzing || !selectedPlant}
                        >
                          {isAnalyzing ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Analyzing Image...
                            </>
                          ) : (
                            "Analyze Plant"
                          )}
                        </Button>
                      </motion.div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {diagnosisResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-6"
            >
              <Card className={diagnosisResult.status === "healthy" ? "border-green-500" : "border-red-500"}>
                <CardHeader className={diagnosisResult.status === "healthy" ? "bg-green-500/10" : "bg-red-500/10"}>
                  <div className="flex items-center gap-2">
                    {diagnosisResult.status === "healthy" ? (
                      <Check className="h-5 w-5 text-green-500" />
                    ) : (
                      <X className="h-5 w-5 text-red-500" />
                    )}
                    <CardTitle>
                      {diagnosisResult.status === "healthy"
                        ? "Plant is Healthy"
                        : `Detected: ${diagnosisResult.disease}`}
                    </CardTitle>
                  </div>
                  <CardDescription>Confidence: {diagnosisResult.confidence}%</CardDescription>
                </CardHeader>

                {diagnosisResult.status === "diseased" && (
                  <CardContent className="pt-6 space-y-4">
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <h3 className="font-medium mb-2">Possible Causes:</h3>
                      <ul className="list-disc pl-5 space-y-1">
                        {diagnosisResult.causes?.map((cause, index) => (
                          <li key={index} className="text-sm">
                            {cause}
                          </li>
                        ))}
                      </ul>
                    </motion.div>

                    <Separator />

                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 }}
                    >
                      <h3 className="font-medium mb-2">Recommended Actions:</h3>
                      <ul className="list-disc pl-5 space-y-1">
                        {diagnosisResult.remedies?.map((remedy, index) => (
                          <li key={index} className="text-sm">
                            {remedy}
                          </li>
                        ))}
                      </ul>
                    </motion.div>

                    <Separator />

                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                    >
                      <h3 className="font-medium mb-2">Prevention Tips:</h3>
                      <ul className="list-disc pl-5 space-y-1">
                        {diagnosisResult.prevention?.map((tip, index) => (
                          <li key={index} className="text-sm">
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </CardContent>
                )}

                <CardFooter className="flex gap-2">
                  <Button onClick={resetForm} className="flex-1">
                    Start New Diagnosis
                  </Button>
                  <Button variant="outline" onClick={saveDiagnosis} className="gap-2">
                    <Save className="h-4 w-4" />
                    Save
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          )}
        </TabsContent>

        <TabsContent value="reference">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card>
              <CardHeader>
                <CardTitle>Reference Images</CardTitle>
                <CardDescription>Compare your plants with these reference images</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="healthy">
                  <TabsList className="grid w-full grid-cols-2 mb-4">
                    <TabsTrigger value="healthy">Healthy Plants</TabsTrigger>
                    <TabsTrigger value="diseased">Common Diseases</TabsTrigger>
                  </TabsList>
                  <TabsContent value="healthy">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <div className="rounded-lg overflow-hidden border">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Healthy%20Tomato.jpg-YF6BNUiDxBwZdhpl3kzCrZ9NHWwh7v.jpeg"
                            alt="Healthy Tomato"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-center">Healthy Tomato</p>
                      </div>
                      <div className="space-y-2">
                        <div className="rounded-lg overflow-hidden border">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Healthy%20Lettuce.jpg-HC30DEdT3y5gES0gfbDCbSbkP6aCe4.jpeg"
                            alt="Healthy Lettuce"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-center">Healthy Lettuce</p>
                      </div>
                      <div className="space-y-2">
                        <div className="rounded-lg overflow-hidden border">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Healthy%20Basil.jpg-PTeBKJGlXcg1OBQNAKgOR80X8nUxXv.jpeg"
                            alt="Healthy Basil"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-center">Healthy Basil</p>
                      </div>
                      <div className="space-y-2">
                        <div className="rounded-lg overflow-hidden border">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Healthy%20Cucumber.jpg-69NTffPgC5656gLVT3I8IZq5epkpIu.jpeg"
                            alt="Healthy Cucumber"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-center">Healthy Cucumber</p>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="diseased">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <div className="rounded-lg overflow-hidden border">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tomato%20Early%20Blight.jpg-9mEEO8WEPi4zVmp5FAH2BEki0m0aLs.jpeg"
                            alt="Tomato Early Blight"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-center">Tomato Early Blight</p>
                      </div>
                      <div className="space-y-2">
                        <div className="rounded-lg overflow-hidden border">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Lettuce%20Downy%20Mildew.jpg-ru9UvKaJULkkcW0vc4dmx5VaDlji5P.jpeg"
                            alt="Lettuce Downy Mildew"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-center">Lettuce Downy Mildew</p>
                      </div>
                      <div className="space-y-2">
                        <div className="rounded-lg overflow-hidden border">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Basil%20Leaf%20Spot.jpg-Fsi9qDug6j3IXGsCkrRpJKIum1BK1x.jpeg"
                            alt="Basil Leaf Spot"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-center">Basil Leaf Spot</p>
                      </div>
                      <div className="space-y-2">
                        <div className="rounded-lg overflow-hidden border">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cucumber%20Powdery%20Mildew.jpg-afvJhTlNfwhB8anpnRrsBpMEdeg95p.jpeg"
                            alt="Cucumber Powdery Mildew"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-center">Cucumber Powdery Mildew</p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full gap-2" onClick={() => setActiveTab("upload")}>
                  <ImageIcon className="h-4 w-4" />
                  Diagnose My Plant
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
