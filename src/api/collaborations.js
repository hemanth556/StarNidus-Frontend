import Api from "./api_instance";

const openingPath = (id) => `/collaborations/${encodeURIComponent(id)}`;
const rolePath = (id, roleId) => `${openingPath(id)}/roles/${encodeURIComponent(roleId)}`;

export async function listCollaborations(page, signal, { authorId, saved } = {}) {
  const path = saved ? "/collaborations/me/saved" : "/collaborations";
  const response = await Api.get(path, { params: { page, authorId }, signal });
  return response.data;
}

export async function getCollaboration(id, signal) {
  const response = await Api.get(openingPath(id), { signal });
  return response.data;
}

export async function createCollaboration(details) {
  const response = await Api.post("/collaborations", details);
  return response.data;
}

export async function updateCollaborationRole(id, roleId, details) {
  const response = await Api.patch(rolePath(id, roleId), details);
  return response.data;
}

export async function saveCollaboration(id, saved) {
  const path = `${openingPath(id)}/save`;
  const response = saved ? await Api.put(path) : await Api.delete(path);
  return response.data;
}

export async function sendCollaborationRequest(id, roleId, details) {
  const response = await Api.post(`${rolePath(id, roleId)}/requests`, details);
  return response.data;
}

export async function updateCollaborationRequest(id, requestId, action) {
  const response = await Api.patch(`${openingPath(id)}/requests/${encodeURIComponent(requestId)}`, { action });
  return response.data;
}

export async function getCollaborationRequests(id, page, signal, filters) {
  const path = id ? `${openingPath(id)}/requests` : "/collaborations/me/requests";
  const response = await Api.get(path, { params: { page, ...filters }, signal });
  return response.data;
}

export async function getReceivedCollaborationRequests(page, signal) {
  const response = await Api.get("/collaborations/me/requests/received", { params: { page }, signal });
  return response.data;
}
