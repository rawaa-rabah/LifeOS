import {
  CheckSquare,
  Sparkles,
  FolderKanban,
  Bell,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import "./Features.css";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI-Powered Organization",
    description:
      "LifeOS automatically sorts and prioritizes your tasks based on deadlines, importance, and your habits.",
    highlighted: true,
  },
  {
    icon: CheckSquare,
    title: "Smart Task Management",
    description:
      "Create, organize, and track tasks with an interface that stays out of your way.",
  },
  {
    icon: FolderKanban,
    title: "Project Organization",
    description:
      "Group tasks into projects with boards, timelines, and progress tracking.",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description:
      "Get notified at the right time, not just the time you set — LifeOS learns your patterns.",
  },
  {
    icon: BarChart3,
    title: "Progress Analytics",
    description:
      "Visualize your productivity trends with clear, simple charts and weekly summaries.",
  },
  {
    icon: RefreshCw,
    title: "Cross-Device Sync",
    description:
      "Your tasks and notes stay in sync instantly across your phone, tablet, and desktop.",
  },
];

const Features = () => {
  return (
    <section className="features" id="features">
      <div className="features__header">
        <div className="features-badge">Features</div>
        <h2 className="features-title">Everything you need, nothing you don't</h2>
        <p className="features-subtitle">
          LifeOS combines the tools you already use into one clean, AI-powered workspace.
        </p>
      </div>

      <div className="features__grid">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              className={`feature-card ${feature.highlighted ? "feature-card--highlighted" : ""}`}
              key={feature.title}
            >
              <div className="feature-card__icon">
                <Icon size={22} />
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__desc">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;