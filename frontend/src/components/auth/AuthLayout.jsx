import { Link } from "react-router-dom";
import { ShieldCheck, Zap, TrendingUp } from "lucide-react";

const PANEL_POINTS = [
  { icon: Zap, text: "Set up your dashboard in under two minutes" },
  { icon: TrendingUp, text: "Watch your productivity score move, daily" },
  { icon: ShieldCheck, text: "Your notes and data stay private, always" },
];

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-[#0F172A] flex font-sans">
      {/* form column */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12">
        <div className="w-full max-w-sm mx-auto">
          <Link to="/" className="flex items-center gap-2 mb-10 w-fit">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#3B82F6]" />
            <span className="font-display font-semibold text-[#F8FAFC] text-[15px] tracking-tight">
              StudySphere
            </span>
          </Link>

          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC] tracking-tight">
            {title}
          </h1>
          {subtitle && <p className="text-sm text-[#94A3B8] mt-2">{subtitle}</p>}

          <div className="mt-8">{children}</div>

          {footer && <div className="mt-8 text-sm text-[#94A3B8]">{footer}</div>}
        </div>
      </div>

      {/* brand column */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#1E1440] border-l border-[#1E293B]">
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: "radial-gradient(circle at 30% 20%, #7C3AED33, transparent 45%), radial-gradient(circle at 80% 70%, #3B82F633, transparent 45%)",
        }} />
        <div className="relative z-10 flex flex-col justify-center px-16 max-w-lg">
          <p className="font-display text-3xl leading-tight font-semibold text-[#F8FAFC]">
            "I deleted four apps the week I started using this."
          </p>
          <p className="text-sm text-[#94A3B8] mt-4">Ananya R. — Final year, CSE</p>

          <div className="mt-14 flex flex-col gap-5">
            {PANEL_POINTS.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#1E293B]/80 border border-[#27324A] flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-[#A78BFA]" strokeWidth={1.75} />
                </div>
                <span className="text-sm text-[#CBD5E1]">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
