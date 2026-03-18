import UniversityHeader from "@/components/university/university-header"
import UniversityStats from "@/components/university/university-stats"
import UniversityAbout from "@/components/university/university-about"
import OpportunityCard from "@/components/discover/opportunity-card"

export default function UniversityPage() {
  return (
    <main className="p-6 space-y-6 max-w-3xl mx-auto">

      <UniversityHeader />

      <UniversityStats />

      <UniversityAbout />

      <div className="space-y-4">
        <OpportunityCard />
        <OpportunityCard />
      </div>

    </main>
  )
}