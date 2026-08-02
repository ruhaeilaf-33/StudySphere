import { useEffect, useState } from "react";
import { StickyNote, Plus, Search, Star, X } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import { notesService } from "../services/notes.service";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", category: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [activeNote, setActiveNote] = useState(null);

  const load = () => {
    setIsLoading(true);
    notesService
      .list({ search })
      .then((data) => setNotes(data.results ?? data))
      .catch(() => setError("Couldn't reach the API — is the Django server running?"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setIsSaving(true);
    setError("");
    try {
      const note = await notesService.create({ title: form.title, category: form.category, content: {} });
      setNotes((prev) => [note, ...prev]);
      setForm({ title: "", category: "" });
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't save that note. Check the backend is running.");
    } finally {
      setIsSaving(false);
    }
  };

  const toggleFavorite = async (note) => {
    setNotes((prev) => prev.map((n) => (n.id === note.id ? { ...n, is_favorite: !n.is_favorite } : n)));
    try {
      await notesService.update(note.id, { is_favorite: !note.is_favorite });
    } catch {
      /* optimistic update already applied */
    }
  };

  return (
    <DashboardLayout title="Notes">
      <div className="flex items-center justify-between mb-6 gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#1E293B] border border-[#27324A] text-sm text-[#F8FAFC] placeholder:text-[#64748B] outline-none focus:border-[#7C3AED]"
          />
        </div>
        <Button className="w-auto px-4" onClick={() => setShowForm((s) => !s)}>
          <Plus size={16} /> New note
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <form onSubmit={handleCreate} className="grid sm:grid-cols-[1fr_180px_auto] gap-3 items-end">
            <TextField
              label="Title"
              placeholder="Thermodynamics — Chapter 4"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              autoFocus
            />
            <TextField
              label="Category"
              placeholder="Physics"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
            <Button type="submit" isLoading={isSaving} className="w-auto px-5 mb-0">Save</Button>
          </form>
        </Card>
      )}

      {error && (
        <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3.5 py-2.5 mb-6">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="h-32 rounded-2xl bg-[#1E293B] animate-pulse" />)}
        </div>
      ) : notes.length === 0 ? (
        <Card>
          <EmptyState
            icon={StickyNote}
            title="No notes yet"
            subtitle="Capture lecture notes, formulas, or quick thoughts here."
            action={<Button className="w-auto px-4" onClick={() => setShowForm(true)}><Plus size={16} /> New note</Button>}
          />
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <Card
              key={note.id}
              className="hover:border-[#7C3AED]/50 transition-colors cursor-pointer"
              onClick={() => setActiveNote(note)}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#64748B]">{note.category || "General"}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(note); }}
                  className="text-[#64748B] hover:text-[#F59E0B]"
                >
                  <Star size={13} className={note.is_favorite ? "text-[#F59E0B] fill-[#F59E0B]" : ""} />
                </button>
              </div>
              <p className="text-sm font-medium text-[#F8FAFC]">{note.title}</p>
              <p className="text-xs text-[#64748B] mt-2">
                Updated {new Date(note.updated_at).toLocaleDateString()}
              </p>
            </Card>
          ))}
        </div>
      )}

      {activeNote && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4" onClick={() => setActiveNote(null)}>
          <div className="bg-[#1E293B] border border-[#27324A] rounded-2xl p-6 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-[#F8FAFC]">{activeNote.title}</h3>
              <button onClick={() => setActiveNote(null)} className="text-[#64748B] hover:text-[#F8FAFC]"><X size={18} /></button>
            </div>
            <p className="text-xs text-[#64748B] mb-4">{activeNote.category || "General"}</p>
            <p className="text-sm text-[#94A3B8]">
              Rich-text editing isn't wired up yet — this is where a TipTap/ProseMirror
              editor would render the JSON stored in this note's <code>content</code> field.
            </p>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
