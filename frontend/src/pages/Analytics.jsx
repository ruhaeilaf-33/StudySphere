import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import { analyticsService } from "../services/analytics.service";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function Analytics() {
  const [days, setDays] = useState([]);

  useEffect(() => {
    analyticsService
      .weekly()
      .then((data) => setDays(data.days))
      .catch(() =>
        setDays(
          [...Array(7)].map((_, i) => ({
            date: new Date(Date.now() - (6 - i) * 86400000).toISOString(),
            score: 0,
          }))
        )
      );
  }, []);

  const chartData = {
    labels: days.map((d) => new Date(d.date).toLocaleDateString("en-US", { weekday: "short" })),
    datasets: [
      {
        label: "Productivity score",
        data: days.map((d) => d.score),
        borderColor: "#7C3AED",
        backgroundColor: (ctx) => {
          const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 240);
          gradient.addColorStop(0, "#7C3AED55");
          gradient.addColorStop(1, "#7C3AED00");
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#3B82F6",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { min: 0, max: 100, grid: { color: "#1E293B" }, ticks: { color: "#64748B" } },
      x: { grid: { display: false }, ticks: { color: "#64748B" } },
    },
  };

  return (
    <DashboardLayout title="Analytics">
      <Card>
        <h3 className="font-display font-semibold text-[#F8FAFC] mb-6">Weekly productivity</h3>
        <Line data={chartData} options={chartOptions} />
      </Card>
    </DashboardLayout>
  );
}
