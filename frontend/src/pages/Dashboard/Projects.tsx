import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, FolderKanban } from "lucide-react";
import Modal from "../../components/common/Modal";
import * as projectService from "../../services/projectService";
import type { Project } from "../../services/projectService";
import "./Projects.css";

const COLORS = [
  { name: "blue", value: "#2563eb" },
  { name: "purple", value: "#9333ea" },
  { name: "green", value: "#16a34a" },
  { name: "orange", value: "#ea580c" },
  { name: "pink", value: "#db2777" },
];

const Projects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedColor, setSelectedColor] = useState(COLORS[0].value);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await projectService.getProjects();
        setProjects(data);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setSelectedColor(COLORS[0].value);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      const newProject = await projectService.createProject(
        name.trim(),
        description.trim(),
        selectedColor
      );
      setProjects([newProject, ...projects]);
      resetForm();
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to create project:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await projectService.deleteProject(id);
      setProjects(projects.filter((p) => p._id !== id));
    } catch (error) {
      console.error("Failed to delete project:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="projects">
        <p>Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="projects">
      <div className="projects__header">
        <div>
          <h1>Projects</h1>
          <p>{projects.length} active projects</p>
        </div>

        <button className="projects__add-btn" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} />
          New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="projects__empty">
          <FolderKanban size={32} />
          <p>No projects yet — create your first one 🚀</p>
        </div>
      ) : (
        <div className="projects__grid">
          {projects.map((project) => {
            const total = project.sections.length;
            const completed = project.sections.filter((s) => s.completed).length;
            const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

            return (
              <div
                className="project-card"
                key={project._id}
                onClick={() => navigate(`/dashboard/projects/${project._id}`)}
              >
                <button
                  className="project-card__delete"
                  onClick={(e) => handleDelete(project._id, e)}
                >
                  <Trash2 size={16} />
                </button>

                <div
                  className="project-card__icon"
                  style={{ background: `${project.color}1A`, color: project.color }}
                >
                  <FolderKanban size={20} />
                </div>

                <h3 className="project-card__name">{project.name}</h3>
                <p className="project-card__desc">
                  {project.description || "No description"}
                </p>

                <div className="project-card__progress-info">
                  <span>
                    {completed}/{total} sections
                  </span>
                  <span>{progress}%</span>
                </div>

                <div className="project-card__progress-bar">
                  <div
                    className="project-card__progress-fill"
                    style={{ width: `${progress}%`, background: project.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="project-modal">
          <h2>Create New Project</h2>
          <p className="project-modal__subtitle">
            Organize your tasks into a focused workspace.
          </p>

          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label htmlFor="projectName">Project Name</label>
              <input
                id="projectName"
                type="text"
                placeholder="e.g. Marketing Website"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
            </div>

            <div className="form-group">
              <label htmlFor="projectDesc">Description (optional)</label>
              <textarea
                id="projectDesc"
                placeholder="What is this project about?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>

            <div className="form-group">
              <label>Color</label>
              <div className="color-picker">
                {COLORS.map((color) => (
                  <button
                    type="button"
                    key={color.name}
                    className={`color-swatch ${
                      selectedColor === color.value ? "color-swatch--active" : ""
                    }`}
                    style={{ background: color.value }}
                    onClick={() => setSelectedColor(color.value)}
                    aria-label={color.name}
                  />
                ))}
              </div>
            </div>

            <button type="submit" className="project-modal__submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create Project"}
            </button>
          </form>
        </div>
      </Modal>
    </div>
  );
};

export default Projects;