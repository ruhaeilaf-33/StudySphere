import { useEffect, useState } from "react";
import { CheckSquare, Clock, FileText, Flame, Zap, ArrowUpRight } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import StatCard from "../components/dashboard/StatCard";
import ProductivityRing from "../components/dashboard/ProductivityRing";
import { analyticsService } from "../services/analytics.service";
import { tasksService } from "../services/tasks.service";
import { useAuth } from "../hooks/useAuth";

const QUOTES = [
  "Discipline is choosing between what you want now and what you want most.",
  "Small daily improvements are the key to staggering long-term results.",
  "You don't have to be great to start, but you have to start to be great.",
];

export default function Dashboard() {
  const { user } = useAuth();
  const [score, setScore] = useState(0);
  const [overview, setOverview] = useState(null);
  const [todaysTasks, setTodaysTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const quote = QUOTES[new Date().getDate() % QUOTES.length];

  useEffect(() => {
    (async () => {
      try {
        const [scoreRes, overviewRes, tasksRes] = await Promise.all([
          analyticsService.productivityScore(),
          analyticsService.overview(),
          tasksService.list({ status: "todo" }),
        ]);
        setScore(scoreRes.score);
        setOverview(overviewRes);
        setTodaysTasks(tasksRes.results ?? tasksRes);
      } catch {
        // Backend not reachable yet in this environment — show empty states instead of crashing.
        setLoadError(true);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  return (
    <DashboardLayout title={`Welcome back${user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}`}>
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Productivity + streak */}
        <Card className="lg:col-span-1 flex flex-col items-center text-center">
          <p className="text-xs text-[#64748B] mb-4">Today's Productivity</p>
          <ProductivityRing score={score} />
          <div className="flex items-center gap-1.5 mt-5 text-xs text-[#F59E0B]">
            <Flame size={14} /> 12 day study streak
          </div>
        </Card>

        {/* Stat grid */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
          <StatCard
            icon={CheckSquare}
            label="Tasks completed"
            value={overview ? `${overview.tasks_completed}/${overview.tasks_total}` : "—"}
            sublabel="This week"
            accent="#10B981"
          />
          <StatCard icon={Clock} label="Study hours" value="4.2h" sublabel="Today" accent="#3B82F6" />
          <StatCard
            icon={FileText}
            label="Assignments pending"
            value={overview ? overview.assignments_pending : "—"}
            sublabel="Across all subjects"
            accent="#7C3AED"
          />
          <StatCard
            icon={Zap}
            label="DSA solved"
            value={overview ? overview.dsa_solved : "—"}
            sublabel="All time"
            accent="#F59E0B"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        {/* Today's tasks */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[#F8FAFC]">Today's Tasks</h3>
            <a href="/tasks" className="text-xs text-[#A78BFA] hover:text-[#C4B5FD] flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </a>
          </div>

          {isLoading ? (
            <div className="flex flex-col gap-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-12 rounded-xl bg-[#1E293B] animate-pulse" />
              ))}
            </div>
          ) : todaysTasks.length === 0 ? (
            <EmptyState
              icon={CheckSquare}
              title={loadError ? "Backend not connected yet" : "No tasks for today"}
              subtitle={
                loadError
                  ? "Run the Django API locally and this fills in automatically."
                  : "You're all caught up. Add a task to get started."
              }
            />
          ) : (
            <div className="flex flex-col gap-2">
              {todaysTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#1E293B]/60 border border-[#27324A]"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        background:
                          task.priority === "high" ? "#EF4444" : task.priority === "medium" ? "#F59E0B" : "#10B981",
                      }}
                    />
                    <span className="text-sm text-[#F8FAFC]">{task.title}</span>
                  </div>
                  <span className="text-xs text-[#64748B]">{task.due_date}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Quote / quick actions */}
        <Card className="flex flex-col justify-between bg-gradient-to-br from-[#7C3AED]/15 to-[#3B82F6]/10">
          <div>
            <p className="text-xs text-[#A78BFA] font-medium mb-3">Today's motivation</p>
            <p className="font-display text-lg leading-snug text-[#F8FAFC]">"{quote}"</p>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
