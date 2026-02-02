"use client"

import { useState } from "react"
import { Bell, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { NotificationList } from "@/components/notification-list"
import { motion } from "framer-motion"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { UserProfile } from "@/components/user-profile"
import { useRouter } from "next/navigation"
import { CustomLogo } from "@/components/custom-logo"

export function DashboardHeader() {
  const [notificationCount, setNotificationCount] = useState(3)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const router = useRouter()

  const clearNotifications = () => {
    setNotificationCount(0)
  }

  const handleLogoClick = () => {
    router.push("/dashboard")
  }

  return (
    <motion.header
      className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-md h-16"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="w-full flex h-full items-center px-4 justify-between">
        <div className="flex items-center gap-3" onClick={handleLogoClick} role="button" tabIndex={0}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <CustomLogo size={40} />
          </motion.div>
          <span className="font-semibold text-xl gradient-text">myFarm</span>
        </div>

        <div className="flex items-center gap-3">
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Button variant="ghost" size="icon" className="relative" onClick={() => setNotificationsOpen(true)}>
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center">
                  {notificationCount}
                </Badge>
              )}
            </Button>
          </motion.div>

          <Dialog open={notificationsOpen} onOpenChange={setNotificationsOpen}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Notifications</DialogTitle>
              </DialogHeader>
              <Separator className="my-4" />
              <NotificationList onClearAll={clearNotifications} />
            </DialogContent>
          </Dialog>

          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Button variant="ghost" size="icon" onClick={() => setProfileOpen(true)}>
              <User className="h-5 w-5" />
            </Button>
          </motion.div>

          <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>User Profile</DialogTitle>
              </DialogHeader>
              <Separator className="my-4" />
              <UserProfile />
            </DialogContent>
          </Dialog>

          <ModeToggle />
        </div>
      </div>
    </motion.header>
  )
}
