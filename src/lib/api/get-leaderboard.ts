import { supabase } from "@/lib/supabase/client"

export async function getLeaderboard() {

  const { data, error } = await supabase
    .from("profiles")
    .select("id,name,university,avatar_url,talent_score")
    .order("talent_score", { ascending: false })
    .limit(50)

  if (error) {
    console.error(error)
    return []
  }

  return data
}