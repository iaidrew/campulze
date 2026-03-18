"use client"

type Notification = {
  message: string
  link: string
  read: boolean
}

export default function NotificationCard({
  notification
}: {
  notification: Notification
}) {

  return (

    <div className="bg-[#111827] border border-gray-800 rounded-lg p-3">

      <p className="text-sm">
        {notification.message}
      </p>

      {notification.link && (
        <a
          href={notification.link}
          className="text-indigo-400 text-xs"
        >
          View
        </a>
      )}

    </div>

  )
}