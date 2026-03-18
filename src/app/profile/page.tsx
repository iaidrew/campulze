"use client"

import ProfileHeader from "@/components/profile/profile-header"
import Skills from "@/components/profile/skills"
import Achievements from "@/components/profile/achievements"
import FeedCard from "@/components/feed/feed-card"
import TalentScore from "@/components/rankings/talent-score"
import { useAuth } from "@/hooks/use-auth"

export default function ProfilePage() {

  const { user, loading } = useAuth(true)

  if (loading) {
    return <p className="p-6">Loading...</p>
  }

  if (!user) return null

  return (
    <main className="p-6 space-y-6 max-w-3xl mx-auto">

      <ProfileHeader />
      <TalentScore />
      <Skills />
      <Achievements />

      <div className="space-y-4">
        <FeedCard />
        <FeedCard />
      </div>

    </main>
  )
}