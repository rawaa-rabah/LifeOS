import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, CheckCircle2, Circle, Clock } from "lucide-react";
import * as projectService from "../../services/projectService";
import type { Project } from "../../services/projectService";
import "./ProjectDetail.css";
import { getDeadlineStatus } from "../../utils/dateHelpers";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchProject = async () => {
      try {
        const data = await projectService.getProjectById(id);
        setProject(data);
      } catch (error) {
        console.error("Failed to fetch project:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const handleAddSection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !title.trim()) return;

    setIsSubmitting(true);
    try {
      const updated = await projectService.addSection(
        id,
        title.trim(),
        description.trim(),
        deadline
      );
      setProject(updated);
      setTitle("");
      setDescription("");
      setDeadline("");
    } catch (error) {
      console.error("Failed to add section:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleSection = async (sectionId: string) => {
    if (!id) return;
    try {
      const updated = await projectService.toggleSection(id, sectionId);
      setProject(updated);
    } catch (error) {
      console.error("Failed to toggle section:", error);
    }
  };

  const handleDeleteSection = async (sectionId: string) => {
    if (!id) return;
    try {
      const updated = await projectService.deleteSection(id, sectionId);
      setProject(updated);
    } catch (error) {
      console.error("Failed to delete section:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="project-detail">
        <p>Loading project...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="project-detail">
        <p>Project not found.</p>
      </div>
    );
  }

  const total = project.sections.length;
  const completed = project.sections.filter((s) => s.completed).length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="project-detail">
      <button className="project-detail__back" onClick={() => navigate("/dashboard/projects")}>
        <ArrowLeft size={16} />
        Back to Projects
      </button>

      <div className="project-detail__header">
        <div
          className="project-detail__icon"
          style={{ background: `${project.color}1A`, color: project.color }}
        >
          {project.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1>{project.name}</h1>
          <p>{project.description || "No description"}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="project-detail__progress-card">
        <div className="project-detail__progress-info">
          <span>
            {completed}/{total} sections completed
          </span>
          <span className="project-detail__progress-percent">{progress}%</span>
        </div>
        <div className="project-detail__progress-bar">
          <div
            className="project-detail__progress-fill"
            style={{ width: `${progress}%`, background: project.color }}
          />
        </div>
      </div>

      {/* Add Section Form */}
      <form className="project-detail__form" onSubmit={handleAddSection}>
        <h3>Add a Section</h3>
        <div className="project-detail__form-row">
          <input
            type="text"
            placeholder="Section title (e.g. Design the UI)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="project-detail__time-input"
          />
        </div>
        <textarea
          placeholder="Short description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
        />
        <button type="submit" disabled={isSubmitting}>
          <Plus size={16} />
          {isSubmitting ? "Adding..." : "Add Section"}
        </button>
      </form>

      {/* Sections List */}
      {project.sections.length === 0 ? (
        <div className="project-detail__empty">
          <p>No sections yet — break this project down into steps 🧩</p>
        </div>
      ) : (
        <div className="project-detail__sections">
          {project.sections.map((section) => (
            <div
              key={section._id}
              className={`section-item ${section.completed ? "section-item--done" : ""}`}
            >
              <button
                className="section-item__check"
                onClick={() => handleToggleSection(section._id)}
              >
                {section.completed ? (
                  <CheckCircle2 size={22} className="check-filled" />
                ) : (
                  <Circle size={22} className="check-empty" />
                )}
              </button>

              <div className="section-item__content">
                <h4>{section.title}</h4>
                {section.description && <p>{section.description}</p>}
                {(() => {
                  const status = getDeadlineStatus(section.deadline, section.completed);
                  if (!status) return null;
                  return (
                    <span className={`section-item__deadline section-item__deadline--${status.level}`}>
                      <Clock size={13} />
                      {status.label}
                    </span>
                  );
                })()}
              </div>

              <button
                className="section-item__delete"
                onClick={() => handleDeleteSection(section._id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;