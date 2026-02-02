"use client"

import { usePathname, useRouter } from "next/navigation"
import { Home, Settings, Leaf, LineChart } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

export function BottomNavigation() {
  const pathname = usePathname()
  const router = useRouter()

  const navItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: Home,
    },
    {
      name: "Diagnose",
      href: "/diagnose",
      icon: Leaf,
    },
    {
      name: "Growth",
      href: "/growth",
      icon: LineChart,
    },
    {
      name: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ]

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-10 bg-background/95 backdrop-blur-md border-t h-14"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="flex items-center justify-around h-full">
        {navItems.map((item) => {
          const isActive = item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href)

          return (
            <motion.button
              key={item.name}
              onClick={() => router.push(item.href)}
              className={cn(
                "flex flex-col items-center justify-center py-1 px-2 w-1/4",
                isActive ? "text-primary" : "text-muted-foreground",
              )}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-[10px] mt-0.5 font-medium">{item.name}</span>
              {isActive && (
                <motion.div
                  className="absolute bottom-0 w-1/4 h-0.5 bg-primary rounded-t-full"
                  layoutId="activeTab"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          )
        })}
      </nav>
    </motion.div>
  )
}
