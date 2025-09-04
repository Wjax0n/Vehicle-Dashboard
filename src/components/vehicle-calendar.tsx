"use client"

import { useState } from "react"
import { Calendar, dateFnsLocalizer, Event } from "react-big-calendar"
import format from "date-fns/format"
import parse from "date-fns/parse"
import startOfWeek from "date-fns/startOfWeek"
import getDay from "date-fns/getDay"
import "react-big-calendar/lib/css/react-big-calendar.css"

const locales = {
  "en-US": require("date-fns/locale/en-US"),
}

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
})

type VehicleCalendarProps = {
  vehicleId: number
  reservations: { title: string; start: Date; end: Date }[]
  onReserve: (event: { title: string; start: Date; end: Date }) => void
}

export function VehicleCalendar({
  vehicleId,
  reservations,
  onReserve,
}: VehicleCalendarProps) {
  const [selecting, setSelecting] = useState<{ start: Date; end: Date } | null>(
    null
  )

  const handleSelectSlot = ({ start, end }: { start: Date; end: Date }) => {
    setSelecting({ start, end })
    const user = prompt("Enter your name to reserve this vehicle:")
    if (!user) return

    // Check for conflicts
    const conflict = reservations.some(
      (r) =>
        (start < r.end && end > r.start) // overlap detection
    )

    if (conflict) {
      alert("⚠️ This vehicle is already reserved for that time.")
      return
    }

    onReserve({ title: `${user} (Vehicle ${vehicleId})`, start, end })
  }

  return (
    <div className="rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-900 p-4">
      <h2 className="text-xl font-bold mb-2">Vehicle {vehicleId}</h2>
      <Calendar
        localizer={localizer}
        events={reservations}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 400 }}
        selectable
        onSelectSlot={handleSelectSlot}
        views={["week"]}
        defaultView="week"
      />
    </div>
  )
}
