import { useEffect, useState } from "react";
import { FileText, Plus } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import { assignmentsService } from "../services/assignments.service";
import { plannerService } from "../services/planner.service";

const COLUMNS = [
  { key: "pending", label: "Pending", color: "#F59E0B" },
  { key: "submitted", label: "Submitted", color: "#10B981" },
  { key: "late", label: "Late", color: "#EF4444" },
];

export default function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", subject: "", deadline: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    setIsLoading(true);
    Promise.all([assignmentsService.list(), plannerService.listSubjects()])
      .then(([assignmentsRes, subjectsRes]) => {
        setAssignments(assignmentsRes.results ?? assignmentsRes);
        setSubjects(subjectsRes.results ?? subjectsRes);
      })
      .catch(() => setError("Couldn't reach the API — is the Django server running?"))
      .finally(() => setIsLoading(false));
  };

  useEffect(load, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.deadline) return;
    setIsSaving(true);
    setError("");
    try {
      const payload = { title: form.title, deadline: form.deadline };
      if (form.subject) payload.subject = form.subject;
      const assignment = await assignmentsService.create(payload);
      setAssignments((prev) => [assignment, ...prev]);
      setForm({ title: "", subject: "", deadline: "" });
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't save that assignment. Check the backend is running.");
    } finally {
      setIsSaving(false);
    }
  };

  const byStatus = (status) => assignments.filter((a) => a.status === status);

  return (
    <DashboardLayout title="Assignments">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[#94A3B8]">{assignments.length} total across all subjects</p>
        <Button className="w-auto px-4" onClick={() => setShowForm((s) => !s)}>
          <Plus size={16} /> New assignment
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <form onSubmit={handleCreate} className="grid sm:grid-cols-[1fr_180px_180px_auto] gap-3 items-end">
            <TextField
              label="Title"
              placeholder="DBMS Assignment 3"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              autoFocus
            />
            <label className="block">
              <span className="text-sm font-medium text-[#CBD5E1]">Subject</span>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="mt-1.5 w-full rounded-xl bg-[#1E293B] border border-[#27324A] px-3.5 py-2.5 text-sm text-[#F8FAFC] outline-none focus:border-[#7C3AED]"
              >
                <option value="">General</option>
                {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </label>
            <TextField
              label="Deadline"
              type="datetime-local"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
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

      <div className="grid md:grid-cols-3 gap-5">
        {COLUMNS.map(({ key, label, color }) => (
          <div key={key}>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full" style={{ background: color }} />
              <h3 className="text-sm font-medium text-[#F8FAFC]">{label}</h3>
              <span className="text-xs text-[#64748B]">({byStatus(key).length})</span>
            </div>
            <div className="flex flex-col gap-3">
              {isLoading ? (
                <div className="h-20 rounded-2xl bg-[#1E293B] animate-pulse" />
              ) : byStatus(key).length === 0 ? (
                <Card><EmptyState icon={FileText} title="Nothing here" /></Card>
              ) : (
                byStatus(key).map((a) => (
                  <Card key={a.id}>
                    <p className="text-sm font-medium text-[#F8FAFC]">{a.title}</p>
                    <p className="text-xs text-[#64748B] mt-1">{a.subject_name || "General"}</p>
                    <p className="text-xs text-[#94A3B8] mt-2 font-mono">
                      Due {new Date(a.deadline).toLocaleDateString()}
                    </p>
                  </Card>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
