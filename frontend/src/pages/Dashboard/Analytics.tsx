import { useState, useEffect } from "react";
import {
  CheckCircle2,
  Clock,
  TrendingUp,
  ListTodo,
  FolderKanban,
  AlertTriangle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import * as analyticsService from "../../services/analyticsService";
import type { AnalyticsData } from "../../services/analyticsService";
import "./Analytics.css";

const Analytics = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const result = await analyticsService.getAnalytics();
        setData(result);
      } catch (error) {
        console.error("Failed to fetch analytics:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (isLoading) {
    return (
      <div className="analytics">
        <p>Loading analytics...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="analytics">
        <p>Failed to load analytics.</p>
      </div>
    );
  }

  const STATS = [
    { label: "Tasks Completed", value: data.completedTasks.toString(), icon: CheckCircle2, color: "#2563eb" },
    { label: "In Progress", value: data.inProgressTasks.toString(), icon: Clock, color: "#ca8a04" },
    { label: "Total Tasks", value: data.totalTasks.toString(), icon: ListTodo, color: "#9333ea" },
    {
      label: "Weekly Growth",
      value: `${data.weeklyGrowth >= 0 ? "+" : ""}${data.weeklyGrowth}%`,
      icon: TrendingUp,
      color: "#16a34a",
    },
  ];

  return (
    <div className="analytics">
      <div className="analytics__header">
        <h1>Analytics</h1>
        <p>Your productivity overview based on real activity</p>
      </div>

      {/* Stat Cards */}
      <div className="analytics__stats">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div className="stat-card" key={stat.label}>
              <div
                className="stat-card__icon"
                style={{ background: `${stat.color}1A`, color: stat.color }}
              >
                <Icon size={20} />
              </div>
              <div>
                <p className="stat-card__value">{stat.value}</p>
                <p className="stat-card__label">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="analytics__grid">
        {/* Weekly Bar Chart */}
        <div className="chart-card">
          <h3>Tasks Completed This Week</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 13 }} />
              <Bar dataKey="completed" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Pie Chart */}
        <div className="chart-card">
          <h3>Tasks by Priority</h3>
          {data.totalTasks === 0 ? (
            <div className="chart-card__empty">No tasks yet</div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={data.priorityData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {data.priorityData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 13 }} />
                </PieChart>
              </ResponsiveContainer>

              <div className="chart-card__legend">
                {data.priorityData.map((entry) => (
                  <div className="legend-item" key={entry.name}>
                    <span style={{ background: entry.color }} />
                    {entry.name} ({entry.value})
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Monthly Trend Line Chart */}
        <div className="chart-card chart-card--wide">
          <h3>Monthly Progress Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data.trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 13 }} />
              <Line type="monotone" dataKey="tasks" stroke="#2563eb" strokeWidth={3} dot={{ fill: "#2563eb", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Projects Section */}
      <div className="analytics__section-title">
        <h2>Projects Overview</h2>
      </div>

      <div className="analytics__stats">
        <div className="stat-card">
          <div className="stat-card__icon" style={{ background: "#2563eb1A", color: "#2563eb" }}>
            <FolderKanban size={20} />
          </div>
          <div>
            <p className="stat-card__value">{data.totalProjects}</p>
            <p className="stat-card__label">Total Projects</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon" style={{ background: "#16a34a1A", color: "#16a34a" }}>
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="stat-card__value">{data.avgProgress}%</p>
            <p className="stat-card__label">Avg. Progress</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon" style={{ background: "#dc26261A", color: "#dc2626" }}>
            <AlertTriangle size={20} />
          </div>
          <div>
            <p className="stat-card__value">{data.overdueSections}</p>
            <p className="stat-card__label">Overdue Sections</p>
          </div>
        </div>
      </div>

      {data.projectProgressData.length > 0 && (
        <div className="chart-card chart-card--wide">
          <h3>Progress by Project</h3>
          <ResponsiveContainer
            width="100%"
            height={Math.max(180, data.projectProgressData.length * 50)}
          >
            <BarChart data={data.projectProgressData} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis
                type="number"
                domain={[0, 100]}
                tick={{ fontSize: 12, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 12, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
                width={120}
              />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 13 }}
                formatter={(value) => `${value}%`}
              />
              <Bar dataKey="progress" radius={[0, 6, 6, 0]}>
                {data.projectProgressData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default Analytics;