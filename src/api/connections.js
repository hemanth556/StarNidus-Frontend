import Api from "./api_instance";

export async function getRequests(page, signal) {
  const response = await Api.get("/connection/getRequests", {
    params: { page, limit: 10 },
    signal,
  });
  return response.data;
}

export async function getSentConnectionRequests(page, signal) {
  const response = await Api.get("/connection/sent-requests", { params: { page }, signal });
  return response.data;
}

export async function getConnections(page, signal) {
  const response = await Api.get("/connection/getConnections", {
    params: { page, limit: 10 },
    signal,
  });
  return response.data;
}

export function getNextConnectionPage(lastPage) {
  return lastPage.hasMore ? Number(lastPage.page) + 1 : undefined;
}

export async function findConnectionPeople({ page, scope, query, signal }) {
  const response = await Api.get("/connection/people", {
    params: { page, scope, q: query },
    signal,
  });
  return response.data;
}

export async function sendConnectionRequest(personId) {
  const response = await Api.post(`/request/send/interested/${encodeURIComponent(personId)}`);
  return response.data;
}

export async function updateConnection({ status, id }) {
  if (!status || !id) throw new Error("Invalid Request");

  const response = await Api.post(`/request/received/${status}/${id}`);
  return response.data;
}
