import { supabase } from "@/lib/supabase/client"

export async function getNotifications(userId: string) {

  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(20)

  if (error) {
    console.error(error)
    return []
  }

  return data
}