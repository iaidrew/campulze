"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { supabase } from "@/lib/supabase/client"
import FeedCard from "@/components/feed/feed-card"
import FollowButton from "@/components/profile/follow-button"

type Profile = {
  id: string
  name: string
  university: string
  bio: string
  avatar_url: string
}

type Post = {
  id: string
  content: string
  image_url: string | null
}

export default function ScholarPage() {

  const params = useParams()
  const id = params?.id as string

  const [profile, setProfile] = useState<Profile | null>(null)
  const [posts, setPosts] = useState<Post[]>([])

  async function loadProfile() {

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .single()

    if (error) {
      console.error(error)
      return
    }

    setProfile(data)
  }

  async function loadPosts() {

    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("user_id", id)
      .order("created_at", { ascending: false })

    if (error) {
      console.error(error)
      return
    }

    setPosts(data || [])
  }

  useEffect(() => {

    if (!id) return

    loadProfile()
    loadPosts()

  }, [id])

  if (!profile) {
    return <p className="p-6">Loading profile...</p>
  }

  return (
    <main className="p-6 space-y-6 max-w-3xl mx-auto">

      <div className="bg-[#111827] border border-gray-800 rounded-xl p-6">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">

            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                className="w-16 h-16 rounded-full"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center">
                {profile.name?.charAt(0)}
              </div>
            )}

            <div>

              <h2 className="text-xl font-bold">
                {profile.name}
              </h2>

              <p className="text-gray-400 text-sm">
                {profile.university}
              </p>

              <p className="text-gray-400 text-sm">
                {profile.bio}
              </p>

            </div>

          </div>

          <FollowButton targetUserId={profile.id} />

        </div>

      </div>

      <div className="space-y-4">

        {posts.map((post) => (

          <FeedCard
            key={post.id}
            post={{
              id: post.id,
              author: profile.name,
              university: profile.university,
              content: post.content,
              image_url: post.image_url || ""
            }}
          />

        ))}

      </div>

    </main>
  )
}