import { PageLayout } from "@/components/page-layout"
import { PremiumCard } from "@/components/premium-card"

export default function CircuitBuilderPage() {
  return (
    <PageLayout title="Circuit Builder" subtitle="Premium drag-and-drop circuit design studio">
      <div className="max-w-6xl mx-auto">
        {/* Main Canvas - Wokwi iframe */}
        <PremiumCard className="p-4 h-[80vh]" glow>
          <div className="h-full w-full rounded-xl overflow-hidden">
            <iframe
              src="https://wokwi.com/projects/new/arduino-uno"
              className="w-full h-full border-0"
              title="Wokwi Arduino Simulator"
              allow="accelerometer; camera; encrypted-media; geolocation; gyroscope; microphone; midi"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            />
          </div>
        </PremiumCard>
      </div>
    </PageLayout>
  )
}
