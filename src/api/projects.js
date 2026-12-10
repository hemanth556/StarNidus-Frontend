import Api from "./api_instance";

const projectPath = (id) => `/projects/${encodeURIComponent(id)}`;
const ownProjectPath = (id) => `/projects/me/projects/${encodeURIComponent(id)}`;

export async function listProjects(page, signal, view = "public", authorId) {
  const path = view === "public" ? "/projects" : view === "saved" ? "/projects/me/saved" : "/projects/me/projects";
  const status = view === "draft" || view === "published" ? view : undefined;
  const response = await Api.get(path, { params: { page, status, authorId }, signal });
  return response.data;
}

export async function getProject(id, signal, own = false) {
  const response = await Api.get(own ? ownProjectPath(id) : projectPath(id), { signal });
  return response.data;
}

export async function saveProject({ id, ...details }) {
  const response = id ? await Api.patch(ownProjectPath(id), details) : await Api.post("/projects", details);
  return response.data;
}

export async function deleteProject(id) {
  await Api.delete(ownProjectPath(id));
}

export async function uploadProjectScreenshot(image) {
  const form = new FormData();
  form.append("image", image);
  const response = await Api.post("/projects/images", form);
  return response.data;
}

export async function updateProjectReaction(id, kind, active) {
  const path = `${projectPath(id)}/reactions/${kind}`;
  const response = active ? await Api.put(path) : await Api.delete(path);
  return response.data;
}

export async function getProjectComments(id, page, signal) {
  const response = await Api.get(`${projectPath(id)}/comments`, { params: { page }, signal });
  return response.data;
}

export async function createProjectComment(id, details) {
  const response = await Api.post(`${projectPath(id)}/comments`, details);
  return response.data;
}
