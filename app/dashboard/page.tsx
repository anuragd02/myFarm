import { DashboardHeader } from "@/components/dashboard-header"
import { ParameterCards } from "@/components/parameter-cards"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <main className="flex-1 container mx-auto px-4 py-4 pb-16">
        <div className="mb-4">
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm mb-4">Monitor your system in real-time.</p>
        </div>
        <ParameterCards />
      </main>
      {/* <BottomNavigation /> */}
    </div>
  )
}
