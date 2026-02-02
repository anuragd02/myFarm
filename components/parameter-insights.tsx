"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, TrendingDown, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

type ParameterInsightsProps = {
  parameterId: string
}

export function ParameterInsights({ parameterId }: ParameterInsightsProps) {
  // Generate insights based on parameter
  const getInsights = () => {
    switch (parameterId) {
      case "ph":
        return {
          trend: "stable",
          message: "Your pH levels have been stable over the past 24 hours, which is ideal for nutrient absorption.",
          recommendation: "Continue monitoring and maintain current nutrient solution.",
        }
      case "tds":
        return {
          trend: "increasing",
          message:
            "TDS levels have been gradually increasing, indicating nutrient concentration is rising as water evaporates.",
          recommendation: "Consider adding fresh water to dilute the nutrient solution if levels continue to rise.",
        }
      case "water-level":
        return {
          trend: "decreasing",
          message: "Water levels are gradually decreasing due to evaporation and plant uptake.",
          recommendation: "Plan to top up your reservoir within the next 48 hours.",
        }
      case "water-temp":
        return {
          trend: "fluctuating",
          message: "Water temperature shows daily fluctuations that may stress your plants.",
          recommendation: "Consider insulating your reservoir or adding a temperature controller.",
        }
      case "air-temp":
        return {
          trend: "stable",
          message: "Air temperature has remained within optimal range for plant growth.",
          recommendation: "No action needed. Continue current environmental controls.",
        }
      case "humidity":
        return {
          trend: "stable",
          message: "Humidity levels are consistent and within the ideal range for your plants.",
          recommendation: "Maintain current ventilation settings.",
        }
      default:
        return {
          trend: "stable",
          message: "Parameter readings are within normal ranges.",
          recommendation: "Continue regular monitoring.",
        }
    }
  }

  const insights = getInsights()

  const getTrendIcon = () => {
    switch (insights.trend) {
      case "increasing":
        return <TrendingUp className="h-5 w-5 text-green-500" />
      case "decreasing":
        return <TrendingDown className="h-5 w-5 text-orange-500" />
      case "fluctuating":
        return <TrendingDown className="h-5 w-5 text-yellow-500" />
      default:
        return <TrendingUp className="h-5 w-5 text-green-500" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          AI Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <motion.div
          className="flex items-start gap-3"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {getTrendIcon()}
          <div>
            <h4 className="font-medium">Trend Analysis</h4>
            <p className="text-sm text-muted-foreground">{insights.message}</p>
          </div>
        </motion.div>

        <motion.div
          className="flex items-start gap-3"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Lightbulb className="h-5 w-5 text-amber-500" />
          <div>
            <h4 className="font-medium">Recommendation</h4>
            <p className="text-sm text-muted-foreground">{insights.recommendation}</p>
          </div>
        </motion.div>
      </CardContent>
    </Card>
  )
}
