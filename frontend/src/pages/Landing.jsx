import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckSquare,
  BookOpen,
  FileText,
  StickyNote,
  CalendarDays,
  Building2,
  Code2,
  BarChart3,
  Timer,
  ArrowRight,
  Flame,
  Menu,
  X,
} from "lucide-react";

/**
 * StudySphere — Landing Page
 * -----------------------------------------------------------------------
 * Design tokens (see /docs/design-tokens.md for the full rationale):
 *   bg        #0F172A   cards   #1E293B
 *   primary   #7C3AED   accent  #3B82F6   success #10B981
 *   text      #F8FAFC   muted   #94A3B8   border  #27324A
 *
 * Display face : Space Grotesk  (headlines — geometric, technical, confident)
 * Body face    : Inter          (everything else)
 * Utility face : JetBrains Mono (stats, scores, labels — "data" register)
 *
 * Signature element: the hero's orbiting productivity ring — every module
 * StudySphere replaces (tasks, notes, DSA, placements...) visually collapses
 * into one score, which is the actual pitch of the product.
 * -----------------------------------------------------------------------
 */

const FEATURES = [
  { icon: BookOpen, name: "Study Planner", desc: "Schedule sessions per subject, set priorities, watch completion climb." },
  { icon: CheckSquare, name: "Task Manager", desc: "Labels, due dates, priority — tasks that don't get lost in a chat app." },
  { icon: FileText, name: "Assignment Tracker", desc: "Every deadline in one place. Submitted, pending, late — always visible." },
  { icon: StickyNote, name: "Notes", desc: "Rich-text notes, organized by subject, searchable in under a second." },
  { icon: CalendarDays, name: "Calendar", desc: "Sessions, assignments, and events layered onto one monthly view." },
  { icon: Building2, name: "Placement Tracker", desc: "Track every company from Applied to Offer — OA, rounds, HR, all of it." },
  { icon: Code2, name: "DSA Tracker", desc: "LeetCode + HackerRank progress, topic coverage, and coding streaks." },
  { icon: BarChart3, name: "Analytics", desc: "Study hours, completion rates, and progress charted week over week." },
  { icon: Timer, name: "Focus Mode", desc: "Distraction-free Pomodoro sessions with session-level statistics." },
];

const STATS = [
  { value: "12,400+", label: "students" },
  { value: "2.1M", label: "tasks completed" },
  { value: "480K", label: "study hours logged" },
  { value: "9", label: "modules, one app" },
];

const TESTIMONIALS = [
  { quote: "I deleted four apps the week I started using this. My placement prep finally lives in one place.", name: "Ananya R.", role: "Final year, CSE" },
  { quote: "The DSA streak is the only reason I didn't stop solving problems in December.", name: "Rohit K.", role: "3rd year, IT" },
  { quote: "Seeing my productivity score drop after a lazy Sunday is oddly the best motivation I've had.", name: "Meera S.", role: "2nd year, ECE" },
];

const ORBIT_ITEMS = [
  { icon: CheckSquare, label: "Tasks", angle: -90, r: 132 },
  { icon: BookOpen, label: "Planner", angle: -18, r: 132 },
  { icon: Code2, label: "DSA", angle: 54, r: 132 },
  { icon: Building2, label: "Placements", angle: 126, r: 132 },
  { icon: StickyNote, label: "Notes", angle: 198, r: 132 },
];

function useCountUp(target, active, duration = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setVal(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return val;
}

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function ProductivityRing() {
  const [ref, inView] = useInView();
  const score = useCountUp(87, inView, 1600);
  const circumference = 2 * Math.PI * 84;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div ref={ref} className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] mx-auto">
      {/* orbit track */}
      <div className="absolute inset-0 rounded-full border border-[#27324A]" />

      {ORBIT_ITEMS.map(({ icon: Icon, label, angle, r }, i) => {
        const rad = (angle * Math.PI) / 180;
        const scale = window?.innerWidth < 640 ? 0.82 : 1;
        const x = Math.cos(rad) * r * scale;
        const y = Math.sin(rad) * r * scale;
        return (
          <div
            key={label}
            className="absolute top-1/2 left-1/2 flex flex-col items-center gap-1.5 orbit-item"
            style={{
              transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
              animationDelay: `${i * 0.15}s`,
            }}
          >
            <div className="w-11 h-11 rounded-2xl bg-[#1E293B]/90 border border-[#27324A] backdrop-blur-md flex items-center justify-center shadow-lg shadow-black/30">
              <Icon size={18} className="text-[#94A3B8]" strokeWidth={1.75} />
            </div>
            <span className="text-[10px] tracking-wide text-[#64748B] font-medium hidden sm:block">{label}</span>
          </div>
        );
      })}

      {/* central score */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg width="200" height="200" viewBox="0 0 200 200" className="-rotate-90">
          <circle cx="100" cy="100" r="84" fill="none" stroke="#1E293B" strokeWidth="10" />
          <circle
            cx="100"
            cy="100"
            r="84"
            fill="none"
            stroke="url(#ringGradient)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(0.16,1,0.3,1)" }}
          />
          <defs>
            <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="font-mono text-4xl sm:text-5xl font-semibold text-[#F8FAFC] tabular-nums">{score}</span>
          <span className="text-[11px] tracking-[0.15em] text-[#64748B] uppercase mt-1">Productivity</span>
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Features", "Analytics", "Testimonials", "Pricing"];
  return (
    <header className="sticky top-0 z-50 border-b border-[#1E293B] bg-[#0F172A]/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#3B82F6]" />
          <span className="font-display font-semibold text-[#F8FAFC] text-[15px] tracking-tight">StudySphere</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href="#" className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">{l}</a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Link to="/login" className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors px-3 py-2">Log in</Link>
          <Link to="/signup" className="text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] transition-colors px-4 py-2 rounded-lg">
            Get started free
          </Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-[#F8FAFC]">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-[#1E293B] px-5 py-4 flex flex-col gap-4 bg-[#0F172A]">
          {links.map((l) => (
            <a key={l} href="#" className="text-sm text-[#94A3B8]">{l}</a>
          ))}
          <Link to="/signup" className="text-sm font-medium text-white bg-[#7C3AED] px-4 py-2 rounded-lg text-center">
            Get started free
          </Link>
        </div>
      )}
    </header>
  );
}

export default function Landing() {
  return (
    <div className="bg-[#0F172A] text-[#F8FAFC] min-h-screen font-sans antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        @keyframes orbitIn {
          from { opacity: 0; transform: translate(var(--tx,0),var(--ty,0)) translate(-50%,-50%) scale(0.6); }
          to   { opacity: 1; }
        }
        .orbit-item { animation: floaty 6s ease-in-out infinite; opacity: 0; animation: orbitIn 0.6s ease forwards, floaty 6s ease-in-out infinite 0.6s; }
        @keyframes floaty { 0%,100% { margin-top: 0px; } 50% { margin-top: -6px; } }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .orbit-item, .fade-up { animation: none !important; opacity: 1 !important; }
        }
      `}</style>

      <Navbar />

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#A78BFA] bg-[#7C3AED]/10 border border-[#7C3AED]/25 rounded-full px-3 py-1 mb-6">
            <Flame size={13} /> Built for the semester you actually have
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-semibold tracking-tight text-[#F8FAFC]">
            Plan. Learn.<br />Track. Achieve.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#94A3B8] max-w-lg leading-relaxed">
            Notes, tasks, assignments, placement prep, and DSA practice — the tools
            you've got scattered across six apps, collapsed into one score you can
            actually watch move.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/signup" className="inline-flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] transition-colors text-white font-medium px-5 py-3 rounded-xl">
              Start for free <ArrowRight size={16} />
            </Link>
            <a href="#" className="inline-flex items-center gap-2 text-[#CBD5E1] hover:text-white transition-colors font-medium px-5 py-3 rounded-xl border border-[#27324A]">
              See it in action
            </a>
          </div>
          <p className="mt-5 text-xs text-[#64748B]">No credit card. Free for students, always.</p>
        </div>

        <div className="fade-up" style={{ animationDelay: "0.15s" }}>
          <ProductivityRing />
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-[#1E293B] bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center sm:text-left">
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#F8FAFC]">{s.value}</div>
              <div className="text-xs sm:text-sm text-[#64748B] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-mono tracking-[0.15em] uppercase text-[#3B82F6]">Everything, one place</span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-3 tracking-tight">
            Nine tools students actually use. Zero tab-switching.
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(({ icon: Icon, name, desc }) => (
            <div
              key={name}
              className="group bg-[#1E293B]/60 border border-[#27324A] rounded-2xl p-6 hover:border-[#7C3AED]/50 hover:bg-[#1E293B] transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7C3AED]/20 to-[#3B82F6]/20 border border-[#7C3AED]/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Icon size={18} className="text-[#A78BFA]" strokeWidth={1.75} />
              </div>
              <h3 className="font-semibold text-[#F8FAFC] text-[15px]">{name}</h3>
              <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT PREVIEW */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
        <div className="rounded-3xl border border-[#27324A] bg-gradient-to-b from-[#1E293B]/80 to-[#0F172A] p-3 sm:p-4">
          <div className="rounded-2xl border border-[#27324A] bg-[#0B1220] overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#27324A]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3B4256]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#3B4256]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#3B4256]" />
              <span className="ml-3 text-xs text-[#64748B] font-mono">app.studysphere.io/dashboard</span>
            </div>
            <div className="p-6 sm:p-10 grid sm:grid-cols-3 gap-5">
              {[
                { label: "Today's Tasks", value: "6/9 done", color: "#10B981" },
                { label: "Study Hours", value: "4.2h logged", color: "#3B82F6" },
                { label: "DSA Streak", value: "12 days", color: "#7C3AED" },
              ].map((m) => (
                <div key={m.label} className="rounded-xl bg-[#1E293B]/70 border border-[#27324A] p-5">
                  <div className="text-xs text-[#64748B] mb-2">{m.label}</div>
                  <div className="font-mono text-xl font-semibold" style={{ color: m.color }}>{m.value}</div>
                  <div className="h-1.5 rounded-full bg-[#0F172A] mt-4 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: "68%", background: m.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono tracking-[0.15em] uppercase text-[#10B981]">From the class of right now</span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-3 tracking-tight">Students, not testimonials from nowhere.</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="bg-[#1E293B]/60 border border-[#27324A] rounded-2xl p-6 flex flex-col justify-between">
              <p className="text-[15px] text-[#CBD5E1] leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#3B82F6] flex items-center justify-center text-xs font-semibold">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-medium text-[#F8FAFC]">{t.name}</div>
                  <div className="text-xs text-[#64748B]">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-[#27324A] bg-gradient-to-br from-[#7C3AED]/20 via-[#1E293B] to-[#3B82F6]/10 px-8 sm:px-16 py-16 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Your semester, on one screen.</h2>
          <p className="text-[#94A3B8] mt-4 max-w-md mx-auto">Set up your dashboard in under two minutes. Free for students, no catch.</p>
          <Link to="/signup" className="inline-flex items-center gap-2 mt-8 bg-[#7C3AED] hover:bg-[#6D28D9] transition-colors text-white font-medium px-6 py-3.5 rounded-xl">
            Get started free <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#1E293B] py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#7C3AED] to-[#3B82F6]" />
            <span className="font-display font-semibold text-sm">StudySphere</span>
          </div>
          <p className="text-xs text-[#64748B]">© 2026 StudySphere. Built for students, by people who missed a lot of deadlines first.</p>
        </div>
      </footer>
    </div>
  );
}
