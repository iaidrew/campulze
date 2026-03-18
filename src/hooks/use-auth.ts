"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase/client"

export function useAuth(required: boolean = false) {

  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    async function checkUser() {

      const { data } = await supabase.auth.getUser()

      setUser(data.user)
      setLoading(false)

      if (required && !data.user) {
        router.push("/login")
      }
    }

    checkUser()

  }, [required, router])

  return { user, loading }
}