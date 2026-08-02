import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, BookOpen, CheckSquare, FileText, StickyNote,
  CalendarDays, Building2, Code2, BarChart3, Timer, Settings,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/planner", icon: BookOpen, label: "Study Planner" },
  { to: "/tasks", icon: CheckSquare, label: "Tasks" },
  { to: "/assignments", icon: FileText, label: "Assignments" },
  { to: "/notes", icon: StickyNote, label: "Notes" },
  { to: "/calendar", icon: CalendarDays, label: "Calendar" },
  { to: "/placements", icon: Building2, label: "Placements" },
  { to: "/dsa", icon: Code2, label: "DSA Tracker" },
  { to: "/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/focus", icon: Timer, label: "Focus Mode" },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-60 shrink-0 border-r border-[#1E293B] bg-[#0F172A] h-screen sticky top-0 px-3 py-5">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#3B82F6]" />
        <span className="font-display font-semibold text-[#F8FAFC] text-[15px] tracking-tight">StudySphere</span>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                isActive
                  ? "bg-[#7C3AED]/15 text-[#F8FAFC] border border-[#7C3AED]/30"
                  : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] border border-transparent"
              }`
            }
          >
            <Icon size={17} strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      <NavLink
        to="/settings"
        className={({ isActive }) =>
          `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
            isActive ? "bg-[#1E293B] text-[#F8FAFC]" : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B]"
          }`
        }
      >
        <Settings size={17} strokeWidth={1.75} />
        Settings
      </NavLink>
    </aside>
  );
}
