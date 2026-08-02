import { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import TextField from "../components/ui/TextField";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { usersService } from "../services/users.service";

export default function Settings() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    full_name: user?.full_name || "",
    college: user?.college || "",
    branch: user?.branch || "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError("");
    setSaved(false);
    try {
      const updated = await usersService.updateMe(form);
      setUser(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't save — check the backend is running.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout title="Settings">
      <div className="max-w-lg">
        <Card>
          <h3 className="font-display font-semibold text-[#F8FAFC] mb-5">Profile details</h3>
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <TextField label="Full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            <TextField label="College" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
            <TextField label="Branch" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} />

            {error && (
              <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3.5 py-2.5">
                {error}
              </div>
            )}

            <Button type="submit" isLoading={isSaving} className="w-auto px-5 mt-2">
              {saved ? "Saved ✓" : "Save changes"}
            </Button>
          </form>
        </Card>

        <Card className="mt-6 border-red-500/20">
          <h3 className="font-display font-semibold text-[#F8FAFC] mb-2">Danger zone</h3>
          <p className="text-xs text-[#64748B] mb-4">Deleting your account removes all tasks, notes, and progress permanently.</p>
          <button className="text-sm text-red-400 hover:text-red-300 font-medium">Delete account</button>
        </Card>
      </div>
    </DashboardLayout>
  );
}
