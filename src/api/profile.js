import Api from "./api_instance";

export async function getProfileOverview(userId, signal) {
  const response = await Api.get(`/profile/people/${encodeURIComponent(userId)}`, { signal });
  return response.data;
}

export async function getProfileCollaborations(userId, page, signal) {
  const response = await Api.get(`/profile/people/${encodeURIComponent(userId)}/collaborated`, {
    params: { page },
    signal,
  });
  return response.data;
}

export async function saveCelebrationDismissal(id) {
  await Api.patch("/profile/celebration/dismiss", { id });
}

export async function updateProfile(formData) {
  const response = await Api.patch("/profile/edit", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}

export async function updatePassword(passwords) {
  const response = await Api.patch("/profile/updatePassword", passwords);
  return response.data;
}

export async function deleteAccount(credentials) {
  const response = await Api.delete("/profile/delete", { data: credentials });
  return response.data;
}
