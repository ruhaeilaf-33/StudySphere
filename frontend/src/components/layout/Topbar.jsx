import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

export default function Topbar({ title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const initials = (user?.full_name || "?")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="h-16 border-b border-[#1E293B] flex items-center justify-between px-5 sm:px-8 sticky top-0 bg-[#0F172A]/90 backdrop-blur-lg z-30">
      <h1 className="font-display font-semibold text-lg text-[#F8FAFC]">{title}</h1>
      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="hidden sm:flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
        >
          <LogOut size={14} /> Log out
        </button>
        <div
          onClick={() => navigate("/profile")}
          className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#3B82F6] flex items-center justify-center text-xs font-semibold cursor-pointer"
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
