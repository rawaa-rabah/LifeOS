import api from "./api";

export interface Section {
  _id: string;
  title: string;
  description: string;
  deadline: string | null;
  completed: boolean;
}

export interface Project {
  _id: string;
  name: string;
  description: string;
  color: string;
  sections: Section[];
  createdAt: string;
}

export const getProjects = async (): Promise<Project[]> => {
  const response = await api.get("/projects");
  return response.data;
};

export const getProjectById = async (id: string): Promise<Project> => {
  const response = await api.get(`/projects/${id}`);
  return response.data;
};

export const createProject = async (
  name: string,
  description: string,
  color: string
): Promise<Project> => {
  const response = await api.post("/projects", { name, description, color });
  return response.data;
};

export const deleteProject = async (id: string): Promise<void> => {
  await api.delete(`/projects/${id}`);
};

export const addSection = async (
  projectId: string,
  title: string,
  description: string,
  deadline: string
): Promise<Project> => {
  const response = await api.post(`/projects/${projectId}/sections`, {
    title,
    description,
    deadline: deadline || null,
  });
  return response.data;
};

export const toggleSection = async (
  projectId: string,
  sectionId: string
): Promise<Project> => {
  const response = await api.patch(`/projects/${projectId}/sections/${sectionId}`);
  return response.data;
};

export const deleteSection = async (
  projectId: string,
  sectionId: string
): Promise<Project> => {
  const response = await api.delete(`/projects/${projectId}/sections/${sectionId}`);
  return response.data;
};