"use client"

import { Button } from "@/components/ui/button"
import { AlertTriangle, CheckCircle, Info } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

type NotificationListProps = {
  onClearAll: () => void
}

export function NotificationList({ onClearAll }: NotificationListProps) {
  const notifications = [
    {
      id: 1,
      title: "Water Temperature Alert",
      message: "Water temperature has risen above 26°C",
      time: "10 minutes ago",
      type: "warning",
    },
    {
      id: 2,
      title: "System Update",
      message: "System successfully updated to version 2.1.0",
      time: "2 hours ago",
      type: "info",
    },
    {
      id: 3,
      title: "pH Level Normalized",
      message: "pH level has returned to normal range",
      time: "Yesterday",
      type: "success",
    },
  ]

  const getIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "info":
      default:
        return <Info className="h-5 w-5 text-blue-500" />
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
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground">{notifications.length} notifications</span>
        <Button variant="ghost" size="sm" onClick={onClearAll}>
          Clear all
        </Button>
      </div>

      <motion.div className="space-y-4" variants={container} initial="hidden" animate="show">
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            variants={item}
            className={cn(
              "p-3 rounded-lg border",
              notification.type === "warning" && "bg-yellow-500/10 border-yellow-500/20",
              notification.type === "success" && "bg-green-500/10 border-green-500/20",
              notification.type === "info" && "bg-blue-500/10 border-blue-500/20",
            )}
          >
            <div className="flex gap-3">
              {getIcon(notification.type)}
              <div className="space-y-1">
                <h4 className="font-medium text-sm">{notification.title}</h4>
                <p className="text-xs text-muted-foreground">{notification.message}</p>
                <p className="text-xs text-muted-foreground/70">{notification.time}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
