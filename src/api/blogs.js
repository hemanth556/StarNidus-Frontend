import Api from "./api_instance";

export async function getBlogs(page, signal, authorId) {
  const response = await Api.get("/blogs", { params: { page, authorId }, signal });
  return response.data;
}

export async function getBlogBySlug(slug, signal) {
  const response = await Api.get(`/blogs/${encodeURIComponent(slug)}`, { signal });
  return response.data;
}

export function getNextBlogPage(lastPage) {
  return lastPage.hasMore ? lastPage.page + 1 : undefined;
}

export async function getMyBlogPosts(page, signal, status) {
  const response = await Api.get("/blogs/me/posts", {
    params: { page, status },
    signal,
  });

  return response.data;
}

export async function createBlogDraft(details) {
  const response = await Api.post("/blogs", details);
  return response.data;
}

export async function uploadBlogImage(image) {
  const form = new FormData();
  form.append("image", image);
  const response = await Api.post("/blogs/images", form);
  return response.data;
}

export async function getMyBlogPost(postId, signal) {
  const response = await Api.get(`/blogs/me/posts/${encodeURIComponent(postId)}`, {
    signal,
  });
  return response.data;
}

export async function updateBlogDraft(postId, details) {
  const response = await Api.patch(
    `/blogs/me/posts/${encodeURIComponent(postId)}`,
    details
  );
  return response.data;
}

export async function publishBlogPost(postId, draft, expectedUpdatedAt) {
  const response = await Api.patch(`/blogs/me/posts/${encodeURIComponent(postId)}/publish`, {
    draft,
    expectedUpdatedAt,
  });
  return response.data;
}

export async function deleteBlogPost(postId) {
  await Api.delete(`/blogs/me/posts/${encodeURIComponent(postId)}`);
}

export async function updateBlogReaction(postId, kind, active) {
  const path = `/blogs/${encodeURIComponent(postId)}/reactions/${kind}`;
  const response = active ? await Api.put(path) : await Api.delete(path);
  return response.data;
}

export async function getSavedBlogs(page, signal) {
  const response = await Api.get("/blogs/me/saved", { params: { page }, signal });
  return response.data;
}

export async function getBlogComments(postId, page, signal) {
  const response = await Api.get(`/blogs/${encodeURIComponent(postId)}/comments`, { params: { page }, signal });
  return response.data;
}

export async function createBlogComment(postId, details) {
  const response = await Api.post(`/blogs/${encodeURIComponent(postId)}/comments`, details);
  return response.data;
}
