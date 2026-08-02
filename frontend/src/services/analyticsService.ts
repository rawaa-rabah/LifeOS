import api from "./api";

export interface WeeklyDataPoint {
  day: string;
  completed: number;
}

export interface PriorityDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface TrendDataPoint {
  week: string;
  tasks: number;
}

export interface ProjectProgressPoint {
  name: string;
  progress: number;
  color: string;
}

export interface AnalyticsData {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  weeklyGrowth: number;
  weeklyData: WeeklyDataPoint[];
  priorityData: PriorityDataPoint[];
  trendData: TrendDataPoint[];
  totalProjects: number;
  avgProgress: number;
  overdueSections: number;
  projectProgressData: ProjectProgressPoint[];
}

export const getAnalytics = async (): Promise<AnalyticsData> => {
  const response = await api.get("/analytics");
  return response.data;
};