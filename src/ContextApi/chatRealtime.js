import { createContext, useContext } from "react";

export const ChatRealtimeContext = createContext({ socket: null, connected: false, unread: 0 });
export const useChatRealtime = () => useContext(ChatRealtimeContext);
