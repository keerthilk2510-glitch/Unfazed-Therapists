import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";
import axiosInstance from "../../api/axiosInstance";

export default function ChatWindow({ clientId }) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    if (!draft.trim()) return;

    const message = { role: "client", content: draft };
    setMessages((current) => [...current, message]);
    setDraft("");

    try {
      const { data } = await axiosInstance.post(`/chat/${clientId}`, {
        content: draft,
      });
      setMessages((current) => [...current, data.message]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "system", content: "Message could not be delivered." },
      ]);
    }
  };

  return (
    <div className="card chat-window">
      <div className="messages">
        {messages.map((message, index) => (
          <MessageBubble key={index} message={message} />
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write a secure message…"
          onKeyDown={(event) => event.key === "Enter" && send()}
        />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}