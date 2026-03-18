import { supabase } from "@/lib/supabase/client"

export async function getTrendingPosts() {

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20)

  if (error) {
    console.error("Supabase error:", error)
    return []
  }

  return data ?? []

}