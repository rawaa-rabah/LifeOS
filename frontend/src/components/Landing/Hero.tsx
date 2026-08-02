import { useState, useEffect } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Modal from "../common/Modal";
import HowItWorksModal from "./HowItWorksModal";
import * as taskService from "../../services/taskService";

import "./Hero.css";

const Hero = () => {
  const navigate = useNavigate();
  const [completionPercent, setCompletionPercent] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchCompletion = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setCompletionPercent(0);
        return;
      }

      try {
        const tasks = await taskService.getTasks();
        if (tasks.length === 0) {
          setCompletionPercent(0);
          return;
        }
        const completed = tasks.filter((t) => t.completed).length;
        const percent = Math.round((completed / tasks.length) * 100);
        setCompletionPercent(percent);
      } catch (error) {
        setCompletionPercent(0);
      }
    };

    fetchCompletion();
  }, []);

  return (
    <section className="hero">
      {/* Background Glow Blobs */}
      <div className="hero-blob hero-blob--one" />
      <div className="hero-blob hero-blob--two" />

      <div className="hero__inner">
        {/* Left Side - Text */}
        <div className="hero__content">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Your AI Productivity Partner</span>
          </div>

          <h1 className="hero-title">
            Organize Your Life
            <br />
            <span className="hero-title--accent">With AI</span>
          </h1>

          <p className="hero-description">
            LifeOS helps you organize tasks, manage projects,
            take notes, and boost productivity — all in one place,
            powered by AI.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => navigate("/signup")}>
              Get Started Free
              <ArrowRight size={18} />
            </button>
            <button className="btn-secondary" onClick={() => setIsModalOpen(true)}>
              See How It Works
            </button>
          </div>

          <div className="hero-trust">
            <div className="hero-avatars">
              <span />
              <span />
              <span />
            </div>
            <p>Trusted by ME</p>
          </div>
        </div>

        {/* Right Side - Mockup */}
        <div className="hero__preview">
          <div className="preview-card">
            <div className="preview-card__header">
              <span className="dot dot--red" />
              <span className="dot dot--yellow" />
              <span className="dot dot--green" />
            </div>

            <div className="preview-card__body">
              <div className="preview-row preview-row--title" />
              <div className="preview-row preview-row--short" />

              <div className="preview-task">
                <div className="preview-check" />
                <div className="preview-task__lines">
                  <div className="preview-line preview-line--full" />
                  <div className="preview-line preview-line--half" />
                </div>
              </div>

              <div className="preview-task">
                <div className="preview-check preview-check--done" />
                <div className="preview-task__lines">
                  <div className="preview-line preview-line--full" />
                  <div className="preview-line preview-line--half" />
                </div>
              </div>

              <div className="preview-task">
                <div className="preview-check" />
                <div className="preview-task__lines">
                  <div className="preview-line preview-line--full" />
                  <div className="preview-line preview-line--half" />
                </div>
              </div>
            </div>
          </div>

          <div className="preview-floating preview-floating--one">
            <Sparkles size={16} />
            <span>AI Suggestion</span>
          </div>

          <div className="preview-floating preview-floating--two">
            <span className="preview-progress-ring" />
            <span>{completionPercent}% Done</span>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <HowItWorksModal />
      </Modal>
    </section>
  );
};

export default Hero;