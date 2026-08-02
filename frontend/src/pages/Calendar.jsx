import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import { calendarService } from "../services/calendar.service";

const EVENT_COLOR = { session: "#3B82F6", assignment: "#F59E0B", custom: "#7C3AED" };
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Calendar() {
  const [cursor, setCursor] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", date: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const month = cursor.getMonth();
  const year = cursor.getFullYear();

  const load = () => {
    calendarService
      .listEvents(month + 1, year)
      .then((data) => setEvents(data.results ?? data))
      .catch(() => setError("Couldn't reach the API — is the Django server running?"));
  };

  useEffect(load, [month, year]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date) return;
    setIsSaving(true);
    setError("");
    try {
      const event = await calendarService.createEvent({ title: form.title, date: form.date, type: "custom" });
      setEvents((prev) => [...prev, event]);
      setForm({ title: "", date: "" });
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't save that event. Check the backend is running.");
    } finally {
      setIsSaving(false);
    }
  };

  const days = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = Array(firstDay).fill(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [month, year]);

  const eventsOn = (day) =>
    events.filter((e) => new Date(e.date).getDate() === day && new Date(e.date).getMonth() === month);

  return (
    <DashboardLayout title="Calendar">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[#94A3B8]">Sessions, assignments, and custom events in one view</p>
        <Button className="w-auto px-4" onClick={() => setShowForm((s) => !s)}>
          <Plus size={16} /> New event
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <form onSubmit={handleCreate} className="grid sm:grid-cols-[1fr_220px_auto] gap-3 items-end">
            <TextField
              label="Event title"
              placeholder="Mid-sem exam"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              autoFocus
            />
            <TextField
              label="Date & time"
              type="datetime-local"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            <Button type="submit" isLoading={isSaving} className="w-auto px-5 mb-0">Add</Button>
          </form>
        </Card>
      )}

      {error && (
        <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3.5 py-2.5 mb-6">
          {error}
        </div>
      )}

      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display font-semibold text-[#F8FAFC]">
            {cursor.toLocaleString("default", { month: "long" })} {year}
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCursor(new Date(year, month - 1, 1))}
              className="w-8 h-8 rounded-lg border border-[#27324A] flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#7C3AED]/50"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              onClick={() => setCursor(new Date(year, month + 1, 1))}
              className="w-8 h-8 rounded-lg border border-[#27324A] flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#7C3AED]/50"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 mb-2">
          {WEEKDAYS.map((d) => (
            <div key={d} className="text-center text-xs text-[#64748B] py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {days.map((day, i) => (
            <div
              key={i}
              className={`aspect-square rounded-xl border p-1.5 flex flex-col ${
                day ? "border-[#27324A] bg-[#1E293B]/40" : "border-transparent"
              }`}
            >
              {day && (
                <>
                  <span className="text-xs text-[#94A3B8]">{day}</span>
                  <div className="flex gap-1 mt-auto flex-wrap">
                    {eventsOn(day).slice(0, 3).map((e) => (
                      <span
                        key={e.id}
                        title={e.title}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: EVENT_COLOR[e.type] }}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </Card>
    </DashboardLayout>
  );
}
