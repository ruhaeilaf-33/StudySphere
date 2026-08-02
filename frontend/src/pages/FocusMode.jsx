import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

export default function FocusMode() {
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("focus"); // focus | break
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          const nextMode = mode === "focus" ? "break" : "focus";
          if (mode === "focus") setSessionsCompleted((c) => c + 1);
          setMode(nextMode);
          return nextMode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [isRunning, mode]);

  const reset = () => {
    setIsRunning(false);
    setMode("focus");
    setSecondsLeft(FOCUS_SECONDS);
  };

  const total = mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;
  const progress = 1 - secondsLeft / total;
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  const circumference = 2 * Math.PI * 130;

  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center font-sans text-[#F8FAFC] px-6">
      <p className="text-xs tracking-[0.2em] uppercase text-[#64748B] mb-8">
        {mode === "focus" ? "Focus session" : "Short break"}
      </p>

      <div className="relative w-72 h-72">
        <svg width="288" height="288" viewBox="0 0 288 288" className="-rotate-90">
          <circle cx="144" cy="144" r="130" fill="none" stroke="#1E293B" strokeWidth="8" />
          <circle
            cx="144"
            cy="144"
            r="130"
            fill="none"
            stroke={mode === "focus" ? "#7C3AED" : "#10B981"}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-5xl font-semibold tabular-nums">{minutes}:{seconds}</span>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-10">
        <button
          onClick={() => setIsRunning((r) => !r)}
          className="w-14 h-14 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] flex items-center justify-center transition-colors"
        >
          {isRunning ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
        </button>
        <button
          onClick={reset}
          className="w-11 h-11 rounded-full border border-[#27324A] flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      <p className="text-xs text-[#64748B] mt-10">{sessionsCompleted} focus sessions completed today</p>
    </div>
  );
}
