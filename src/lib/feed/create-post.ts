import { supabase } from "@/lib/supabase/client"

export async function createPost(content: string, type: string) {
  const { error } = await supabase
    .from("posts")
    .insert([{ content, type }])

  if (error) {
    console.error(error)
  }
}