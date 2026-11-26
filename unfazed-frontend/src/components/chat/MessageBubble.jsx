export default function MessageBubble({ message }) {
  return (
    <div className={`bubble ${message.role}`}>
      <p>{message.content}</p>
      <span>{new Date(message.createdAt || Date.now()).toLocaleTimeString()}</span>
    </div>
  );
}