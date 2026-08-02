import api from "./api";

export interface Note {
  _id: string;
  content: string;
  color: string;
  updatedAt: string;
}

export const getNotes = async (): Promise<Note[]> => {
  const response = await api.get("/notes");
  return response.data;
};

export const createNote = async (color: string): Promise<Note> => {
  const response = await api.post("/notes", { color });
  return response.data;
};

export const updateNote = async (id: string, content: string): Promise<Note> => {
  const response = await api.patch(`/notes/${id}`, { content });
  return response.data;
};

export const deleteNote = async (id: string): Promise<void> => {
  await api.delete(`/notes/${id}`);
};