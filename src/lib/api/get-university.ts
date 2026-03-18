import { supabase } from "@/lib/supabase/client"

export async function getUniversity(slug: string) {

  const { data, error } = await supabase
    .from("universities")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error) {
    console.error(error)
    return null
  }

  return data
}