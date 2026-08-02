import { useEffect, useState } from "react";
import { Building2, Plus, ArrowRight } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import { placementsService } from "../services/placements.service";

const STAGES = [
  { key: "applied", label: "Applied" },
  { key: "oa", label: "OA" },
  { key: "interview_1", label: "Interview 1" },
  { key: "interview_2", label: "Interview 2" },
  { key: "hr", label: "HR" },
  { key: "offer", label: "Offer" },
];

export default function Placements() {
  const [placements, setPlacements] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ company_name: "", role: "", package: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    setIsLoading(true);
    placementsService
      .list()
      .then((data) => setPlacements(data.results ?? data))
      .catch(() => setError("Couldn't reach the API — is the Django server running?"))
      .finally(() => setIsLoading(false));
  };

  useEffect(load, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.company_name.trim() || !form.role.trim()) return;
    setIsSaving(true);
    setError("");
    try {
      const placement = await placementsService.create(form);
      setPlacements((prev) => [placement, ...prev]);
      setForm({ company_name: "", role: "", package: "" });
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't save that application. Check the backend is running.");
    } finally {
      setIsSaving(false);
    }
  };

  const advanceStage = async (placement) => {
    const idx = STAGES.findIndex((s) => s.key === placement.stage);
    if (idx === -1 || idx === STAGES.length - 1) return;
    const nextStage = STAGES[idx + 1].key;
    setPlacements((prev) => prev.map((p) => (p.id === placement.id ? { ...p, stage: nextStage } : p)));
    try {
      await placementsService.setStage(placement.id, nextStage);
    } catch {
      /* optimistic update already applied */
    }
  };

  return (
    <DashboardLayout title="Placement Tracker">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[#94A3B8]">{placements.length} companies in your pipeline</p>
        <Button className="w-auto px-4" onClick={() => setShowForm((s) => !s)}>
          <Plus size={16} /> New application
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <form onSubmit={handleCreate} className="grid sm:grid-cols-[1fr_1fr_140px_auto] gap-3 items-end">
            <TextField
              label="Company"
              placeholder="Google"
              value={form.company_name}
              onChange={(e) => setForm({ ...form, company_name: e.target.value })}
              autoFocus
            />
            <TextField
              label="Role"
              placeholder="SDE Intern"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
            <TextField
              label="Package"
              placeholder="₹12 LPA"
              value={form.package}
              onChange={(e) => setForm({ ...form, package: e.target.value })}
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

      {isLoading ? (
        <div className="h-40 rounded-2xl bg-[#1E293B] animate-pulse" />
      ) : placements.length === 0 ? (
        <Card>
          <EmptyState
            icon={Building2}
            title="No applications yet"
            subtitle="Track every company from Applied through Offer, in one board."
            action={<Button className="w-auto px-4" onClick={() => setShowForm(true)}><Plus size={16} /> New application</Button>}
          />
        </Card>
      ) : (
        <div className="overflow-x-auto">
          <div className="flex gap-4 min-w-max pb-2">
            {STAGES.map((stage) => (
              <div key={stage.key} className="w-64 shrink-0">
                <h3 className="text-sm font-medium text-[#F8FAFC] mb-3">
                  {stage.label} <span className="text-[#64748B]">({placements.filter((p) => p.stage === stage.key).length})</span>
                </h3>
                <div className="flex flex-col gap-3">
                  {placements.filter((p) => p.stage === stage.key).map((p) => (
                    <Card key={p.id}>
                      <p className="text-sm font-medium text-[#F8FAFC]">{p.company_name}</p>
                      <p className="text-xs text-[#94A3B8] mt-1">{p.role}</p>
                      {p.package && <p className="text-xs text-[#10B981] mt-1.5 font-mono">{p.package}</p>}
                      {stage.key !== "offer" && (
                        <button
                          onClick={() => advanceStage(p)}
                          className="flex items-center gap-1 text-xs text-[#A78BFA] hover:text-[#C4B5FD] mt-3"
                        >
                          Move to {STAGES[STAGES.findIndex((s) => s.key === stage.key) + 1]?.label} <ArrowRight size={12} />
                        </button>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
