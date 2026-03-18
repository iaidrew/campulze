import { supabase } from "@/lib/supabase/client"

export async function getOpportunities() {

  const { data, error } = await supabase
    .from("opportunities")
    .select("*")
    .order("deadline", { ascending: true })

  if (error) {
    console.error(error)
    return []
  }

  return data
}