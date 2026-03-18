import { supabase } from "@/lib/supabase/client"

export async function createProfile(userId: string, email: string) {

  const name = email.split("@")[0]

  const { error } = await supabase
    .from("profiles")
    .insert({
      id: userId,
      name: name,
      university: "",
      bio: "",
      avatar_url: ""
    })

  if (error) {
    console.error(error)
  }

}