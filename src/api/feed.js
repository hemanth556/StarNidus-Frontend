import Api from "./api_instance";

export async function getFeed(page, signal) {
  const response = await Api.get("/connection/getFeed", {
    params: { page, limit: 10 },
    signal,
  });
  return response.data;
}

export function sendInterest({ status, id }) {
  if (!status || !id) throw new Error("Invalid request");

  return Api.post(`/request/send/${status}/${id}`);
}
