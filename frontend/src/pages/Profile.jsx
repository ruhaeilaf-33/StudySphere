import { Award, Flame } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";

const BADGES = [
  { label: "7 Day Streak", unlocked: true },
  { label: "30 Day Streak", unlocked: false },
  { label: "50 Problems Solved", unlocked: true },
  { label: "100 Tasks Completed", unlocked: false },
  { label: "Assignment Master", unlocked: false },
  { label: "Placement Ready", unlocked: false },
];

export default function Profile() {
  const { user } = useAuth();
  const initials = (user?.full_name || "?").split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <DashboardLayout title="Profile">
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#3B82F6] flex items-center justify-center text-xl font-semibold mb-4">
            {initials}
          </div>
          <h2 className="font-display font-semibold text-lg text-[#F8FAFC]">{user?.full_name || "Your name"}</h2>
          <p className="text-sm text-[#64748B] mt-1">{user?.email}</p>
          {user?.college && <p className="text-xs text-[#94A3B8] mt-3">{user.college} · {user.branch}</p>}
          <div className="flex items-center gap-1.5 mt-4 text-xs text-[#F59E0B]">
            <Flame size={14} /> 12 day streak
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="font-display font-semibold text-[#F8FAFC] mb-5">Achievements</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {BADGES.map((b) => (
              <div
                key={b.label}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${
                  b.unlocked ? "border-[#7C3AED]/30 bg-[#7C3AED]/10" : "border-[#27324A] bg-[#1E293B]/40 opacity-60"
                }`}
              >
                <Award size={17} className={b.unlocked ? "text-[#A78BFA]" : "text-[#64748B]"} />
                <span className="text-sm text-[#F8FAFC]">{b.label}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
