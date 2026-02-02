import { PlantHistory } from "@/components/plant-history"
import { BottomNavigation } from "@/components/bottom-navigation"
import { DashboardHeader } from "@/components/dashboard-header"

export default function HistoryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <main className="flex-1 container mx-auto px-4 py-6 pb-20">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Plant History</h1>
          <p className="text-muted-foreground">View your past plant diagnoses and track growth over time.</p>
        </div>
        <PlantHistory />
      </main>
      {/* <BottomNavigation /> */}
    </div>
  )
}
