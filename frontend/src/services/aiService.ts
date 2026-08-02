import api from "./api";

export const sendMessage = async (message: string): Promise<string> => {
  const response = await api.post("/ai/chat", { message });
  return response.data.response;
};