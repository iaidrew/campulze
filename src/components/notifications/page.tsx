import NotificationsList from "@/components/notifications/notifications-list"

export default function NotificationsPage() {
  return (
    <main className="p-6 max-w-3xl mx-auto space-y-6">

      <h1 className="text-2xl font-bold">
        Notifications
      </h1>

      <NotificationsList />

    </main>
  )
}