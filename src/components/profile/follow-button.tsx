"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase/client"

export default function FollowButton({ targetUserId }: { targetUserId: string }) {

  const [userId, setUserId] = useState<string | null>(null)
  const [isFollowing, setIsFollowing] = useState(false)

  useEffect(() => {

    async function loadUser() {

      const { data } = await supabase.auth.getUser()

      if (!data.user) return

      setUserId(data.user.id)

      const { data: follow } = await supabase
        .from("follows")
        .select("*")
        .eq("follower_id", data.user.id)
        .eq("following_id", targetUserId)
        .single()

      if (follow) setIsFollowing(true)

    }

    loadUser()

  }, [targetUserId])

  async function toggleFollow() {

    if (!userId) {
      alert("Login first")
      return
    }

    if (isFollowing) {

      await supabase
        .from("follows")
        .delete()
        .eq("follower_id", userId)
        .eq("following_id", targetUserId)

      setIsFollowing(false)

    } else {

      await supabase
        .from("follows")
        .insert({
          follower_id: userId,
          following_id: targetUserId
        })

      setIsFollowing(true)

    }

  }

  return (
    <button
      onClick={toggleFollow}
      className="px-4 py-2 bg-indigo-600 rounded text-white"
    >
      {isFollowing ? "Unfollow" : "Follow"}
    </button>
  )
}