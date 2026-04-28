import apiClient, { apiRoutes } from "./apiClient";

export interface UpdateMePayload {
  firstname: string;
  lastname: string;
  date_of_birth: string;
  biography: string;
}

export interface UpdatePasswordPayload {
  current_password: string;
  new_password: string;
}

export interface UpdateEmailPayload {
  current_email: string;
  new_email: string;
  password: string;
}

export const updateMe = (data: UpdateMePayload) =>
  apiClient.patch(apiRoutes.users.me, data);

export const updateAvatar = (file: File) => {
  const formData = new FormData();
  formData.append("avatar", file);

  return apiClient.patch(apiRoutes.users.avatar, formData);
};

export const getAvatar = () =>
  apiClient.get<Blob>(apiRoutes.users.avatar, { responseType: "blob" });

export const updatePassword = (data: UpdatePasswordPayload) =>
  apiClient.patch(apiRoutes.users.password, data);

export const updateEmail = (data: UpdateEmailPayload) =>
  apiClient.patch(apiRoutes.users.email, data);
