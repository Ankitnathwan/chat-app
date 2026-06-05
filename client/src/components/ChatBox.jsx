import Message from "./Message";

function ChatBox({ messages }) {
  return (
    <div className="chat-box">
      {messages.map((msg) => (
        <Message key={msg.id} msg={msg} />
      ))}
    </div>
  );
}

export default ChatBox;