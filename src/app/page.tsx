"use client";

import { useState } from "react";
import { Calendar as BigCalendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import "react-big-calendar/lib/css/react-big-calendar.css";

type Vehicle = { id: number; name: string; odometer: number };
type Reservation = { vehicleId: number; user: string; start: Date; end: Date };

// date-fns localizer
const locales = {};
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

export default function VehicleDashboard() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([
    { id: 1, name: "Tesla Model Y", odometer: 14230 },
    { id: 2, name: "Kia EV6 GT-Line", odometer: 9830 },
    { id: 3, name: "Ford F-150 Lightning", odometer: 22050 },
  ]);

  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [form, setForm] = useState({ vehicleId: 1, user: "", start: "", end: "", milesDriven: 0 });

  const handleReserve = () => {
    if (!form.user || !form.start || !form.end) return;

    const newStart = new Date(form.start);
    const newEnd = new Date(form.end);

    const conflict = reservations.some(
      (r) => r.vehicleId === form.vehicleId && newStart < r.end && newEnd > r.start
    );

    if (conflict) {
      alert("This vehicle is already reserved for the selected time.");
      return;
    }

    setReservations([...reservations, { vehicleId: form.vehicleId, user: form.user, start: newStart, end: newEnd }]);

    if (form.milesDriven > 0) {
      setVehicles((prev) =>
        prev.map((v) => (v.id === form.vehicleId ? { ...v, odometer: v.odometer + form.milesDriven } : v))
      );
    }

    setForm({ ...form, user: "", start: "", end: "", milesDriven: 0 });
  };

  const events = reservations.map((r) => {
    const vehicle = vehicles.find((v) => v.id === r.vehicleId);
    return {
      title: `${vehicle?.name} - ${r.user}`,
      start: r.start,
      end: r.end,
    };
  });

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">Vehicle Dashboard</h1>

      {/* Reservation Form */}
      <div className="max-w-lg mb-6 p-4 bg-white shadow rounded">
        <h2 className="text-xl font-semibold mb-4">Make a Reservation</h2>
        <select
          value={form.vehicleId}
          onChange={(e) => setForm({ ...form, vehicleId: Number(e.target.value) })}
          className="border p-2 mb-2 w-full"
        >
          {vehicles.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name} (Odometer: {v.odometer} mi)
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Your Name"
          value={form.user}
          onChange={(e) => setForm({ ...form, user: e.target.value })}
          className="border p-2 mb-2 w-full"
        />
        <input
          type="datetime-local"
          value={form.start}
          onChange={(e) => setForm({ ...form, start: e.target.value })}
          className="border p-2 mb-2 w-full"
        />
        <input
          type="datetime-local"
          value={form.end}
          onChange={(e) => setForm({ ...form, end: e.target.value })}
          className="border p-2 mb-2 w-full"
        />
        <input
          type="number"
          placeholder="Miles driven after use"
          value={form.milesDriven}
          onChange={(e) => setForm({ ...form, milesDriven: parseInt(e.target.value) || 0 })}
          className="border p-2 mb-2 w-full"
        />
        <button onClick={handleReserve} className="bg-blue-600 text-white p-2 rounded w-full hover:bg-blue-700">
          Reserve
        </button>
      </div>

      {/* Calendar View */}
      <div className="bg-white p-4 shadow rounded">
        <BigCalendar localizer={localizer} events={events} startAccessor="start" endAccessor="end" style={{ height: 500 }} defaultView="week" />
      </div>
    </div>
  );
}
