import { useState, useEffect } from "react";
import { Plus, Trash2, CheckCircle2, Circle } from "lucide-react";
import * as taskService from "../../services/taskService";
import type { Task } from "../../services/taskService";
import "./Tasks.css";

type Priority = "low" | "medium" | "high";
type Filter = "all" | "active" | "completed";

const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

const Tasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [newTitle, setNewTitle] = useState("");
  const [newPriority, setNewPriority] = useState<Priority>("medium");
  const [filter, setFilter] = useState<Filter>("all");

  // جلب المهام أول ما تفتح الصفحة
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await taskService.getTasks();
        setTasks(data);
      } catch (error) {
        console.error("Failed to fetch tasks:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const newTask = await taskService.createTask(newTitle.trim(), newPriority);
      setTasks([newTask, ...tasks]);
      setNewTitle("");
      setNewPriority("medium");
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

  const toggleTask = async (task: Task) => {
    try {
      const updated = await taskService.updateTask(task._id, {
        completed: !task.completed,
      });
      setTasks(tasks.map((t) => (t._id === task._id ? updated : t)));
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const remainingCount = tasks.filter((t) => !t.completed).length;

  if (isLoading) {
    return (
      <div className="tasks">
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="tasks">
      <div className="tasks__header">
        <h1>Tasks</h1>
        <p>
          {remainingCount} task{remainingCount !== 1 ? "s" : ""} remaining
        </p>
      </div>

      {/* Add Task Form */}
      <form className="tasks__form" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />

        <select
          value={newPriority}
          onChange={(e) => setNewPriority(e.target.value as Priority)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button type="submit">
          <Plus size={18} />
          Add
        </button>
      </form>

      {/* Filter Tabs */}
      <div className="tasks__filters">
        {(["all", "active", "completed"] as Filter[]).map((f) => (
          <button
            key={f}
            className={`tasks__filter-btn ${filter === f ? "tasks__filter-btn--active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <div className="tasks__empty">
          <p>No tasks here yet 🎯</p>
        </div>
      ) : (
        <ul className="tasks__list">
          {filteredTasks.map((task) => (
            <li key={task._id} className={`task-item ${task.completed ? "task-item--done" : ""}`}>
              <button className="task-item__check" onClick={() => toggleTask(task)}>
                {task.completed ? (
                  <CheckCircle2 size={22} className="check-filled" />
                ) : (
                  <Circle size={22} className="check-empty" />
                )}
              </button>

              <span className="task-item__title">{task.title}</span>

              <span className={`task-item__priority task-item__priority--${task.priority}`}>
                {PRIORITY_LABELS[task.priority]}
              </span>

              <button className="task-item__delete" onClick={() => handleDeleteTask(task._id)}>
                <Trash2 size={17} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Tasks;