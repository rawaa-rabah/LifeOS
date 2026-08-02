const Task = require("../models/Task");
const Project = require("../models/Project");

const getAnalytics = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId });
    const projects = await Project.find({ userId: req.userId });

    // ===== Tasks Analytics =====
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.completed).length;
    const inProgressTasks = totalTasks - completedTasks;

    const priorityCounts = { low: 0, medium: 0, high: 0 };
    tasks.forEach((t) => {
      priorityCounts[t.priority] = (priorityCounts[t.priority] || 0) + 1;
    });

    const priorityData = [
      { name: "High", value: priorityCounts.high, color: "#dc2626" },
      { name: "Medium", value: priorityCounts.medium, color: "#ca8a04" },
      { name: "Low", value: priorityCounts.low, color: "#16a34a" },
    ];

    const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const weeklyData = [];
    for (let i = 6; i >= 0; i--) {
      const day = new Date(today);
      day.setDate(day.getDate() - i);
      const nextDay = new Date(day);
      nextDay.setDate(day.getDate() + 1);

      const completedCount = tasks.filter(
        (t) =>
          t.completed &&
          new Date(t.updatedAt) >= day &&
          new Date(t.updatedAt) < nextDay
      ).length;

      weeklyData.push({ day: dayLabels[day.getDay()], completed: completedCount });
    }

    const trendData = [];
    for (let w = 3; w >= 0; w--) {
      const weekStart = new Date(today);
      weekStart.setDate(weekStart.getDate() - w * 7 - 6);
      const weekEnd = new Date(today);
      weekEnd.setDate(weekEnd.getDate() - w * 7 + 1);

      const count = tasks.filter(
        (t) => new Date(t.createdAt) >= weekStart && new Date(t.createdAt) < weekEnd
      ).length;

      trendData.push({ week: `W${4 - w}`, tasks: count });
    }

    const thisWeekCompleted = weeklyData.reduce((sum, d) => sum + d.completed, 0);

    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(lastWeekStart.getDate() - 13);
    const lastWeekEnd = new Date(today);
    lastWeekEnd.setDate(lastWeekEnd.getDate() - 6);

    const lastWeekCompleted = tasks.filter(
      (t) =>
        t.completed &&
        new Date(t.updatedAt) >= lastWeekStart &&
        new Date(t.updatedAt) < lastWeekEnd
    ).length;

    let weeklyGrowth = 0;
    if (lastWeekCompleted === 0) {
      weeklyGrowth = thisWeekCompleted > 0 ? 100 : 0;
    } else {
      weeklyGrowth = Math.round(
        ((thisWeekCompleted - lastWeekCompleted) / lastWeekCompleted) * 100
      );
    }

    // ===== Projects Analytics =====
    const totalProjects = projects.length;

    const projectProgressData = projects.map((p) => {
      const total = p.sections.length;
      const completed = p.sections.filter((s) => s.completed).length;
      const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
      return { name: p.name, progress, color: p.color };
    });

    const avgProgress =
      projectProgressData.length === 0
        ? 0
        : Math.round(
            projectProgressData.reduce((sum, p) => sum + p.progress, 0) /
              projectProgressData.length
          );

    let overdueSections = 0;
    const now = new Date();
    projects.forEach((p) => {
      p.sections.forEach((s) => {
        if (!s.completed && s.deadline && new Date(s.deadline) < now) {
          overdueSections++;
        }
      });
    });

    res.status(200).json({
      totalTasks,
      completedTasks,
      inProgressTasks,
      weeklyGrowth,
      weeklyData,
      priorityData,
      trendData,
      totalProjects,
      avgProgress,
      overdueSections,
      projectProgressData,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getAnalytics };