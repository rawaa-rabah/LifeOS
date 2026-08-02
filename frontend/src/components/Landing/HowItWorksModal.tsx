import { ListChecks, Sparkles, TrendingUp } from "lucide-react";
import "./HowItWorksModal.css";

const STEPS = [
  {
    icon: ListChecks,
    title: "Capture Everything",
    description:
      "Add your tasks, notes, and ideas in seconds. No structure needed — just write it down.",
  },
  {
    icon: Sparkles,
    title: "Let AI Organize It",
    description:
      "LifeOS automatically sorts, prioritizes, and schedules everything based on your goals.",
  },
  {
    icon: TrendingUp,
    title: "Stay in Flow",
    description:
      "Get smart reminders and daily focus suggestions, so you always know what's next.",
  },
];

const HowItWorksModal = () => {
  return (
    <div className="how-modal">
      <div className="how-modal__badge">How It Works</div>
      <h2 className="how-modal__title">Three steps to a clearer mind</h2>
      <p className="how-modal__subtitle">
        No complicated setup. LifeOS gets out of your way and lets you focus.
      </p>

      <div className="how-modal__steps">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <div className="how-modal__step" key={step.title}>
              <div className="how-modal__number">{`0${index + 1}`}</div>
              <div className="how-modal__icon">
                <Icon size={20} />
              </div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HowItWorksModal;
