import api from "./api";

export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  bio: string;
  avatarUrl: string;
  notifications: {
    taskReminders: boolean;
    weeklySummary: boolean;
    aiSuggestions: boolean;
  };
}

export const getMe = async (): Promise<UserProfile> => {
  const response = await api.get("/users/me");
  return response.data;
};

export const updateProfile = async (
  name: string,
  email: string,
  bio: string
) => {
  const response = await api.patch("/users/me", { name, email, bio });
  return response.data;
};

export const updatePassword = async (
  currentPassword: string,
  newPassword: string
) => {
  const response = await api.patch("/users/me/password", {
    currentPassword,
    newPassword,
  });
  return response.data;
};

export const updateNotifications = async (notifications: {
  taskReminders: boolean;
  weeklySummary: boolean;
  aiSuggestions: boolean;
}) => {
  const response = await api.patch("/users/me/notifications", notifications);
  return response.data;
};
export const updateAvatar = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("avatar", file);

  const response = await api.patch("/users/me/avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data.avatarUrl;
};