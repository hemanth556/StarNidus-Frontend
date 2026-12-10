import Api from "./api_instance";

const root = "/chat";
const path = (id) => `${root}/conversations/${encodeURIComponent(id)}`;
const get = async (url, options) => (await Api.get(url, options)).data;
const post = async (url, body) => (await Api.post(url, body)).data;

const socketEndpoint = new URL(Api.getUri({ url: `${root}/socket` }), window.location.origin);
export const chatOrigin = socketEndpoint.origin;
export const chatSocketPath = socketEndpoint.pathname;
export const getConversations = (signal, before) => get(`${root}/conversations`, { signal, params: { before } });
export const getConversation = (id, signal) => get(path(id), { signal });
export const getUnreadMessages = (signal) => get(`${root}/unread`, { signal });
export const getMessages = (id, signal, cursor) => get(`${path(id)}/messages`, { signal, params: cursor });
export const startConversation = (peerId) => post(`${root}/direct`, { peerId });
export const createChatGroup = (data) => post(`${root}/groups`, data);
export const markChatRead = (id, sequence) => post(`${path(id)}/read`, { sequence });
export const changeChatGroup = (id, data) => Api.patch(`${path(id)}/group`, data);
export const chatPhotoUrl = (id, messageId) => Api.getUri({ url: `${path(id)}/photos/${encodeURIComponent(messageId)}` });

export function sendChatMessage(id, { clientId, text, photo }) {
  if (!photo) return post(`${path(id)}/messages`, { clientId, text });
  const body = new FormData();
  body.append("clientId", clientId);
  body.append("text", text);
  body.append("photo", photo);
  return post(`${path(id)}/messages`, body);
}
