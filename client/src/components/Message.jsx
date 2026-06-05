function Message({ msg }) {
  return (
    <div className="message">
      <p>{msg.text}</p>
      <small>{msg.time}</small>
    </div>
  );
}

export default Message;