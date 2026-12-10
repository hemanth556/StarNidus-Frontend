import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { io } from "socket.io-client";
import { chatOrigin, chatSocketPath, getUnreadMessages } from "../api/chat";
import { ChatRealtimeContext } from "./chatRealtime";

function ChatSession({ children }) {
  const socket = useMemo(() => io(chatOrigin, { path: chatSocketPath, autoConnect: false, withCredentials: true }), []);
  const [connected, setConnected] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let timer;
    let revision = 0;
    function refreshUnread() {
      const current = ++revision;
      clearTimeout(timer);
      timer = setTimeout(async () => {
        try {
          const { count } = await getUnreadMessages(controller.signal);
          if (!controller.signal.aborted && current === revision) setUnread(count);
        } catch {
          // The next connection or conversation event refreshes the count.
        }
      }, 80);
    }
    function onConnect() {
      setConnected(true);
      refreshUnread();
    }
    function onDisconnect() {
      setConnected(false);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("chat:changed", refreshUnread);
    socket.connect();
    refreshUnread();
    return () => {
      controller.abort();
      clearTimeout(timer);
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("chat:changed", refreshUnread);
      socket.disconnect();
    };
  }, [socket]);

  return <ChatRealtimeContext.Provider value={{ socket, connected, unread }}>{children}</ChatRealtimeContext.Provider>;
}

export default function ChatRealtimeProvider({ children }) {
  const userId = useSelector((state) => state.user?._id);
  return userId ? <ChatSession key={userId}>{children}</ChatSession> : children;
}
