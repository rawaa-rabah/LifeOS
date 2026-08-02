import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Pricing.css";

const FEATURES = [
  "Unlimited tasks and projects",
  "AI Assistant powered by your real data",
  "Analytics and progress tracking",
  "Deadline reminders",
];

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <section className="pricing" id="pricing">
      <div className="pricing__header">
        <div className="pricing-badge">Pricing</div>
        <h2 className="pricing-title">Simple, and free</h2>
        <p className="pricing-subtitle">
          LifeOS is currently free to use — no hidden fees.
        </p>
      </div>

      <div className="pricing__card">
        <span className="pricing__plan-label">Free Plan</span>
        <div className="pricing__price">
          $0<span>/month</span>
        </div>

        <ul className="pricing__features">
          {FEATURES.map((f) => (
            <li key={f}>
              <Check size={16} />
              {f}
            </li>
          ))}
        </ul>

        <button className="pricing__cta" onClick={() => navigate("/signup")}>
          Get Started Free
        </button>
      </div>
    </section>
  );
};

export default Pricing;