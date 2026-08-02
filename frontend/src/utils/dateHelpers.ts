export const getDeadlineStatus = (deadline: string | null, completed: boolean) => {
  if (!deadline || completed) return null;

  const now = new Date();
  const due = new Date(deadline);
  const diffMs = due.getTime() - now.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { label: `Overdue by ${Math.abs(diffDays)} day${Math.abs(diffDays) !== 1 ? "s" : ""}`, level: "overdue" };
  }
  if (diffDays === 0) {
    return { label: "Due today", level: "urgent" };
  }
  if (diffDays <= 2) {
    return { label: `Due in ${diffDays} day${diffDays !== 1 ? "s" : ""}`, level: "soon" };
  }
  return { label: `Due in ${diffDays} days`, level: "normal" };
};