"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function UserProfile() {
  return (
    <div className="py-4">
      <div className="flex items-center gap-4 mb-4">
        <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
          JD
        </div>
        <div>
          <h3 className="font-medium">John Doe</h3>
          <p className="text-sm text-muted-foreground">john@example.com</p>
        </div>
      </div>
      <Separator className="my-4" />
      <div className="space-y-2">
        <p className="text-sm font-medium">Device ID</p>
        <p className="text-sm text-muted-foreground">HG-12345</p>
      </div>
      <Separator className="my-4" />
      <Button variant="outline" className="w-full">
        Sign Out
      </Button>
    </div>
  )
}
