import { GrowthTracking } from "@/components/growth-tracking"
import { BottomNavigation } from "@/components/bottom-navigation"
import { DashboardHeader } from "@/components/dashboard-header"

export default function GrowthPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <main className="flex-1 container mx-auto px-4 py-6 pb-20">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Growth Tracking</h1>
          <p className="text-muted-foreground">Monitor and track your plant growth over time.</p>
        </div>
        <GrowthTracking />
      </main>
      {/* <BottomNavigation /> */}
    </div>
  )
}
