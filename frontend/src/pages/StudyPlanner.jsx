import { useEffect, useState } from "react";
import { BookOpen, Plus, Clock } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import { plannerService } from "../services/planner.service";

const COLORS = ["#7C3AED", "#3B82F6", "#10B981", "#F59E0B", "#EF4444"];

export default function StudyPlanner() {
  const [subjects, setSubjects] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", target_hours_per_week: 5, color: COLORS[0] });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    setIsLoading(true);
    Promise.all([
      plannerService.listSubjects(),
      plannerService.listSessions({ status: "planned" }),
    ])
      .then(([subjectsRes, sessionsRes]) => {
        setSubjects(subjectsRes.results ?? subjectsRes);
        setSessions(sessionsRes.results ?? sessionsRes);
      })
      .catch(() => setError("Couldn't reach the API — is the Django server running?"))
      .finally(() => setIsLoading(false));
  };

  useEffect(load, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setIsSaving(true);
    setError("");
    try {
      const subject = await plannerService.createSubject(form);
      setSubjects((prev) => [...prev, subject]);
      setForm({ name: "", target_hours_per_week: 5, color: COLORS[0] });
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't save that subject. Check the backend is running.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout title="Study Planner">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[#94A3B8]">{subjects.length} subjects · {sessions.length} sessions scheduled</p>
        <Button className="w-auto px-4" onClick={() => setShowForm((s) => !s)}>
          <Plus size={16} /> New subject
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <form onSubmit={handleCreate} className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[180px]">
              <TextField
                label="Subject name"
                placeholder="Data Structures"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                autoFocus
              />
            </div>
            <div className="w-40">
              <TextField
                label="Target hrs/week"
                type="number"
                min="1"
                value={form.target_hours_per_week}
                onChange={(e) => setForm({ ...form, target_hours_per_week: Number(e.target.value) })}
              />
            </div>
            <div className="flex gap-2 mb-2.5">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setForm({ ...form, color: c })}
                  className="w-7 h-7 rounded-full border-2"
                  style={{ background: c, borderColor: form.color === c ? "#F8FAFC" : "transparent" }}
                />
              ))}
            </div>
            <Button type="submit" isLoading={isSaving} className="w-auto px-5 mb-0.5">Add</Button>
          </form>
        </Card>
      )}

      {error && (
        <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3.5 py-2.5 mb-6">
          {error}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="font-display font-semibold text-[#F8FAFC] mb-4">Subjects</h3>
          {isLoading ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => <div key={i} className="h-24 rounded-2xl bg-[#1E293B] animate-pulse" />)}
            </div>
          ) : subjects.length === 0 ? (
            <Card>
              <EmptyState
                icon={BookOpen}
                title="No subjects yet"
                subtitle="Add a subject to start scheduling study sessions against it."
                action={<Button className="w-auto px-4" onClick={() => setShowForm(true)}><Plus size={16} /> New subject</Button>}
              />
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {subjects.map((s) => (
                <Card key={s.id}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                    <span className="text-sm font-medium text-[#F8FAFC]">{s.name}</span>
                  </div>
                  <p className="text-xs text-[#64748B]">Target: {s.target_hours_per_week}h / week</p>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="font-display font-semibold text-[#F8FAFC] mb-4">Upcoming sessions</h3>
          <Card>
            {sessions.length === 0 ? (
              <EmptyState icon={Clock} title="Nothing scheduled" subtitle="Sessions you plan will show up here." />
            ) : (
              <div className="flex flex-col gap-3">
                {sessions.map((s) => (
                  <div key={s.id} className="flex items-center justify-between text-sm">
                    <span className="text-[#F8FAFC]">{s.subject_name}</span>
                    <span className="text-xs text-[#64748B] font-mono">{s.start_time}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
