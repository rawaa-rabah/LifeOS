import { Sparkles, MessageSquare, Zap } from "lucide-react";
import "./AISection.css";

const AISection = () => {
  return (
    <section className="ai-section" id="ai">
      <div className="ai-section__inner">
        <div className="ai-section__content">
          <div className="ai-section__badge">
            <Sparkles size={16} />
            <span>Powered by AI</span>
          </div>

          <h2 className="ai-section__title">
            An assistant that actually
            <br />
            <span className="ai-section__title--accent">knows your work</span>
          </h2>

          <p className="ai-section__desc">
            LifeOS's AI Assistant isn't a generic chatbot. It reads your real
            tasks, projects, and deadlines — and answers based on what's
            actually happening in your workspace, not guesses.
          </p>

          <ul className="ai-section__features">
            <li>
              <Zap size={16} />
              Understands your pending tasks and priorities
            </li>
            <li>
              <Zap size={16} />
              Tracks project progress and overdue deadlines
            </li>
            <li>
              <Zap size={16} />
              Gives suggestions based on your real activity
            </li>
          </ul>
        </div>

        <div className="ai-section__preview">
          <div className="ai-chat-mock">
            <div className="ai-chat-mock__header">
              <MessageSquare size={16} />
              <span>AI Assistant</span>
            </div>
            <div className="ai-chat-mock__body">
              <div className="ai-chat-bubble ai-chat-bubble--user">
                What's overdue this week?
              </div>
              <div className="ai-chat-bubble ai-chat-bubble--ai">
                You have 2 overdue sections in "Website Redesign" — want me to
                help prioritize them?
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISection;