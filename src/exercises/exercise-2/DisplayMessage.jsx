// Displays the message only when visible is true
function DisplayMessage({ message, visible }) {
  if (!visible) {
    return null;
  }

  return <p>{message}</p>;
}

export default DisplayMessage;
