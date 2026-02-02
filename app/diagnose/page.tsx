import { DiagnoseForm } from "@/components/diagnose-form"
import { BottomNavigation } from "@/components/bottom-navigation"
import { DashboardHeader } from "@/components/dashboard-header"

export default function DiagnosePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <main className="flex-1 container mx-auto px-4 py-6 pb-20">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Diagnose Plant</h1>
          <p className="text-muted-foreground">Upload a photo to diagnose plant health issues.</p>
        </div>
        <DiagnoseForm />
      </main>
      {/* <BottomNavigation /> */}
    </div>
  )
}
