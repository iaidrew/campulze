import { supabase } from "@/lib/supabase/client"

export async function uploadMedia(
  file: File,
  folder: string
) {
  const fileExt = file.name.split(".").pop()
  const fileName = `${Date.now()}.${fileExt}`

  const filePath = `${folder}/${fileName}`

  const { error } = await supabase.storage
    .from("media")
    .upload(filePath, file)

  if (error) {
    console.error(error)
    return null
  }

  const { data } = supabase.storage
    .from("media")
    .getPublicUrl(filePath)

  return data.publicUrl
}