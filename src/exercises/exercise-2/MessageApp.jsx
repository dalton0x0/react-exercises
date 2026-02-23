import { useState } from "react";
import DisplayMessage from "./DisplayMessage";
import ToggleMessageVisibility from "./ToggleMessageVisibility";
import UpdateMessage from "./UpdateMessage";

// Parent component that manages the message content and visibility state
function MessageApp() {
  const [message, setMessage] = useState("Bonjour le monde");
  const [visible, setVisible] = useState(true);

  const handleToggle = () => {
    setVisible((prev) => !prev);
  };

  const handleUpdate = (newMessage) => {
    setMessage(newMessage);
  };

  return (
    <div>
      <h2>Exercice 2 - Message</h2>
      <DisplayMessage message={message} visible={visible} />
      <ToggleMessageVisibility visible={visible} onToggle={handleToggle} />
      <UpdateMessage message={message} onUpdate={handleUpdate} />
    </div>
  );
}

export default MessageApp;
