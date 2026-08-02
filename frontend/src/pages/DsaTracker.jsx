import { useEffect, useState } from "react";
import { Code2, Flame, Plus } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import StatCard from "../components/dashboard/StatCard";
import { dsaService } from "../services/dsa.service";

const PLATFORMS = ["leetcode", "hackerrank", "gfg"];
const DIFFICULTIES = ["easy", "medium", "hard"];

export default function DsaTracker() {
  const [problems, setProblems] = useState([]);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ platform: "leetcode", problem_title: "", difficulty: "medium", topic: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    setIsLoading(true);
    Promise.all([dsaService.list(), dsaService.stats()])
      .then(([listRes, statsRes]) => {
        setProblems(listRes.results ?? listRes);
        setStats(statsRes);
      })
      .catch(() => setError("Couldn't reach the API — is the Django server running?"))
      .finally(() => setIsLoading(false));
  };

  useEffect(load, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.problem_title.trim()) return;
    setIsSaving(true);
    setError("");
    try {
      const problem = await dsaService.create(form);
      setProblems((prev) => [problem, ...prev]);
      setForm({ platform: "leetcode", problem_title: "", difficulty: "medium", topic: "" });
      setShowForm(false);
      dsaService.stats().then(setStats).catch(() => {});
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't save that problem. Check the backend is running.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout title="DSA Tracker">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[#94A3B8]">LeetCode &amp; HackerRank progress in one place</p>
        <Button className="w-auto px-4" onClick={() => setShowForm((s) => !s)}>
          <Plus size={16} /> Log a problem
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <form onSubmit={handleCreate} className="grid sm:grid-cols-[140px_1fr_140px_160px_auto] gap-3 items-end">
            <label className="block">
              <span className="text-sm font-medium text-[#CBD5E1]">Platform</span>
              <select
                value={form.platform}
                onChange={(e) => setForm({ ...form, platform: e.target.value })}
                className="mt-1.5 w-full rounded-xl bg-[#1E293B] border border-[#27324A] px-3.5 py-2.5 text-sm text-[#F8FAFC] outline-none focus:border-[#7C3AED]"
              >
                {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </label>
            <TextField
              label="Problem"
              placeholder="Two Sum"
              value={form.problem_title}
              onChange={(e) => setForm({ ...form, problem_title: e.target.value })}
              autoFocus
            />
            <label className="block">
              <span className="text-sm font-medium text-[#CBD5E1]">Difficulty</span>
              <select
                value={form.difficulty}
                onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                className="mt-1.5 w-full rounded-xl bg-[#1E293B] border border-[#27324A] px-3.5 py-2.5 text-sm text-[#F8FAFC] outline-none focus:border-[#7C3AED]"
              >
                {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </label>
            <TextField
              label="Topic"
              placeholder="Arrays"
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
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

      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Code2} label="Total solved" value={stats?.total_solved ?? "—"} accent="#7C3AED" />
        <StatCard icon={Flame} label="Current streak" value={stats ? `${stats.current_streak}d` : "—"} accent="#F59E0B" />
        <StatCard icon={Code2} label="Easy" value={stats?.by_difficulty?.easy ?? 0} accent="#10B981" />
        <StatCard icon={Code2} label="Hard" value={stats?.by_difficulty?.hard ?? 0} accent="#EF4444" />
      </div>

      <Card>
        <h3 className="font-display font-semibold text-[#F8FAFC] mb-4">Recent problems</h3>
        {isLoading ? (
          <div className="flex flex-col gap-3">
            {[...Array(3)].map((_, i) => <div key={i} className="h-12 rounded-xl bg-[#1E293B] animate-pulse" />)}
          </div>
        ) : problems.length === 0 ? (
          <EmptyState
            icon={Code2}
            title="No problems logged yet"
            subtitle="Log problems as you solve them to build your streak."
            action={<Button className="w-auto px-4" onClick={() => setShowForm(true)}><Plus size={16} /> Log a problem</Button>}
          />
        ) : (
          <div className="flex flex-col gap-2">
            {problems.map((p) => (
              <div key={p.id} className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#1E293B]/60 border border-[#27324A]">
                <div>
                  <p className="text-sm text-[#F8FAFC]">{p.problem_title}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{p.platform} · {p.topic}</p>
                </div>
                <span
                  className="text-xs font-mono px-2 py-1 rounded-md"
                  style={{
                    color: p.difficulty === "hard" ? "#EF4444" : p.difficulty === "medium" ? "#F59E0B" : "#10B981",
                    background: `${p.difficulty === "hard" ? "#EF4444" : p.difficulty === "medium" ? "#F59E0B" : "#10B981"}1A`,
                  }}
                >
                  {p.difficulty}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
}
