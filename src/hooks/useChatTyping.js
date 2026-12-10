import { useEffect, useState } from "react";

export default function useChatTyping(socket, conversationId) {
  const [people, setPeople] = useState([]);
  useEffect(() => {
    const timers = new Map();
    function clear(userId) {
      clearTimeout(timers.get(userId));
      timers.delete(userId);
      setPeople((current) => current.filter((id) => id !== userId));
    }
    function update(change) {
      if (change.conversationId !== conversationId) return;
      clear(change.userId);
      if (change.typing) {
        setPeople((current) => [...current, change.userId]);
        timers.set(change.userId, setTimeout(() => clear(change.userId), 4000));
      }
    }
    socket?.on("chat:typing", update);
    return () => {
      socket?.off("chat:typing", update);
      for (const timer of timers.values()) clearTimeout(timer);
    };
  }, [socket, conversationId]);
  return people;
}
