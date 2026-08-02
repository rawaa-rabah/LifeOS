import { ListChecks, Sparkles, TrendingUp } from "lucide-react";
import "./HowItWorks.css";

const STEPS = [
  {
    number: "01",
    icon: ListChecks,
    title: "Capture Everything",
    description:
      "Add your tasks, notes, and ideas in seconds. No structure needed — just write it down.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Let AI Organize It",
    description:
      "LifeOS automatically sorts, prioritizes, and schedules everything based on your goals.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Stay in Flow",
    description:
      "Get smart reminders and daily focus suggestions, so you always know what's next.",
  },
];

const HowItWorks = () => {
  return (
    <section className="how" id="how-it-works">
      <div className="how__header">
        <div className="how-badge">How It Works</div>
        <h2 className="how-title">Three steps to a clearer mind</h2>
        <p className="how-subtitle">
          No complicated setup. LifeOS gets out of your way and lets you focus.
        </p>
      </div>

      <div className="how__steps">
        <div className="how__line" />

        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div className="how-step" key={step.number}>
              <div className="how-step__number">{step.number}</div>

              <div className="how-step__icon">
                <Icon size={22} />
              </div>

              <h3 className="how-step__title">{step.title}</h3>
              <p className="how-step__desc">{step.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HowItWorks;