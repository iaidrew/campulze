"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase/client"
import { getNotifications } from "@/lib/api/get-notifications"
import NotificationCard from "@/components/notifications/notification-card"

export default function NotificationsPage() {

  const [notifications, setNotifications] = useState<any[]>([])

  async function loadNotifications() {

    const { data } = await supabase.auth.getUser()

    if (!data.user) return

    const list = await getNotifications(data.user.id)

    setNotifications(list)

  }

  useEffect(() => {
    loadNotifications()
  }, [])

  return (

    <main className="p-6 max-w-2xl mx-auto space-y-4">

      <h1 className="text-xl font-bold">
        Notifications
      </h1>

      {notifications.map((notification) => (

        <NotificationCard
          key={notification.id}
          notification={notification}
        />

      ))}

    </main>

  )
}