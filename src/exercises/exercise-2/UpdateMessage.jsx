// Text input that allows the user to update the message content
function UpdateMessage({ message, onUpdate }) {
  return (
    <div>
      <label htmlFor="message-input">Modifier le message : </label>
      <input
        id="message-input"
        type="text"
        value={message}
        onChange={(e) => onUpdate(e.target.value)}
      />
    </div>
  );
}

export default UpdateMessage;
