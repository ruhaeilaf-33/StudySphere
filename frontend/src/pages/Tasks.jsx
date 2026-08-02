import { useEffect, useState } from "react";
import { CheckSquare, Plus, Trash2 } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import { tasksService } from "../services/tasks.service";

const PRIORITY_COLOR = { high: "#EF4444", medium: "#F59E0B", low: "#10B981" };

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", priority: "medium", due_date: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    setIsLoading(true);
    try {
      const data = await tasksService.list();
      setTasks(data.results ?? data);
    } catch {
      setTasks([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setIsSaving(true);
    setError("");
    try {
      const payload = { title: form.title, priority: form.priority };
      if (form.due_date) payload.due_date = form.due_date;
      const task = await tasksService.create(payload);
      setTasks((prev) => [task, ...prev]);
      setForm({ title: "", priority: "medium", due_date: "" });
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't save that task. Check the backend is running.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleComplete = async (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: "done", progress: 100 } : t)));
    try {
      await tasksService.complete(id);
    } catch {
      /* optimistic update already applied */
    }
  };

  const handleDelete = async (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    try {
      await tasksService.remove(id);
    } catch {
      /* optimistic update already applied */
    }
  };

  return (
    <DashboardLayout title="Tasks">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[#94A3B8]">{tasks.length} tasks · {tasks.filter((t) => t.status === "done").length} completed</p>
        <Button className="w-auto px-4" onClick={() => setShowForm((s) => !s)}>
          <Plus size={16} /> New task
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <form onSubmit={handleCreate} className="grid sm:grid-cols-[1fr_140px_160px_auto] gap-3 items-end">
            <TextField
              label="Task title"
              placeholder="Finish DBMS assignment 3"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              autoFocus
            />
            <label className="block">
              <span className="text-sm font-medium text-[#CBD5E1]">Priority</span>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="mt-1.5 w-full rounded-xl bg-[#1E293B] border border-[#27324A] px-3.5 py-2.5 text-sm text-[#F8FAFC] outline-none focus:border-[#7C3AED]"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
            <TextField
              label="Due date"
              type="date"
              value={form.due_date}
              onChange={(e) => setForm({ ...form, due_date: e.target.value })}
            />
            <Button type="submit" isLoading={isSaving} className="w-auto px-5 mb-0">
              Add
            </Button>
          </form>
          {error && (
            <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3.5 py-2.5 mt-3">
              {error}
            </div>
          )}
        </Card>
      )}

      <Card>
        {isLoading ? (
          <div className="flex flex-col gap-3">
            {[...Array(4)].map((_, i) => <div key={i} className="h-12 rounded-xl bg-[#1E293B] animate-pulse" />)}
          </div>
        ) : tasks.length === 0 ? (
          <EmptyState
            icon={CheckSquare}
            title="No tasks yet"
            subtitle="Create your first task, or connect the Django API to load real data."
            action={<Button className="w-auto px-4" onClick={() => setShowForm(true)}><Plus size={16} /> New task</Button>}
          />
        ) : (
          <div className="flex flex-col gap-2">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#1E293B]/60 border border-[#27324A] group">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    onClick={() => handleComplete(task.id)}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      task.status === "done" ? "bg-[#10B981] border-[#10B981]" : "border-[#3B4256] hover:border-[#7C3AED]"
                    }`}
                  >
                    {task.status === "done" && <CheckSquare size={12} className="text-white" />}
                  </button>
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: PRIORITY_COLOR[task.priority] || "#64748B" }}
                  />
                  <span className={`text-sm truncate ${task.status === "done" ? "text-[#64748B] line-through" : "text-[#F8FAFC]"}`}>
                    {task.title}
                  </span>
                </div>
                <button onClick={() => handleDelete(task.id)} className="opacity-0 group-hover:opacity-100 text-[#64748B] hover:text-red-400 transition">
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
}
