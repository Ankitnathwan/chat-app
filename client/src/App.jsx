import { useEffect, useState } from "react";

import ChatBox from "./components/ChatBox";
import MessageInput from "./components/MessageInput";

import { socket } from "./socket/socket";

import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);

  const sendMessage = (message) => {
    const messageData = {
      id: Date.now(),
      text: message,
      time: new Date().toLocaleTimeString(),
    };

    socket.emit("send_message", messageData);
  };

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  return (
    <div className="container">
      <h1>Realtime Chat</h1>

      <ChatBox messages={messages} />

      <MessageInput sendMessage={sendMessage} />
    </div>
  );
}

export default App;