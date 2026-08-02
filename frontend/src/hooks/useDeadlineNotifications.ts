import { useState, useEffect, useRef, useCallback } from "react";
import * as projectService from "../services/projectService";
import type { ToastData } from "../components/common/Toast";

export const useDeadlineNotifications = () => {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const notifiedIds = useRef<Set<string>>(new Set());

  const checkDeadlines = useCallback(async () => {
    try {
      const projects = await projectService.getProjects();
      const now = new Date();
      const newToasts: ToastData[] = [];

      projects.forEach((project) => {
        project.sections.forEach((section) => {
          if (section.completed || !section.deadline) return;
          if (notifiedIds.current.has(section._id)) return;

          const due = new Date(section.deadline);
          const diffDays = Math.ceil(
            (due.setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) /
              (1000 * 60 * 60 * 24)
          );

          if (diffDays < 0) {
            newToasts.push({
              id: section._id,
              title: "Deadline passed ⏰",
              message: `"${section.title}" in "${project.name}" is overdue. Time to finish it up!`,
            });
            notifiedIds.current.add(section._id);
          } else if (diffDays === 0) {
            newToasts.push({
              id: section._id,
              title: "Due today ⚠️",
              message: `"${section.title}" in "${project.name}" is due today.`,
            });
            notifiedIds.current.add(section._id);
          }
        });
      });

      if (newToasts.length > 0) {
        setToasts((prev) => [...prev, ...newToasts]);
      }
    } catch (error) {
      console.error("Failed to check deadlines:", error);
    }
  }, []);

  useEffect(() => {
    checkDeadlines();
    const interval = setInterval(checkDeadlines, 5 * 60 * 1000); // كل 5 دقائق
    return () => clearInterval(interval);
  }, [checkDeadlines]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return { toasts, dismissToast };
};