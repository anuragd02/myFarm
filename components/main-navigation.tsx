"use client"

import { usePathname, useRouter } from "next/navigation"
import { Home, Settings, Leaf, LineChart } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface MainNavigationProps {
  className?: string
}

export function MainNavigation({ className }: MainNavigationProps) {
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
    <div className={cn("w-[240px] shrink-0 border-r pr-4", className)}>
      <nav className="flex flex-col gap-2 py-4">
        {navItems.map((item) => {
          const isActive = item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href)

          return (
            <Button
              key={item.name}
              variant={isActive ? "default" : "ghost"}
              className={cn("justify-start", isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground")}
              onClick={() => router.push(item.href)}
            >
              <item.icon className="mr-2 h-5 w-5" />
              {item.name}
            </Button>
          )
        })}
      </nav>
    </div>
  )
}
