// Toggles the message visibility via a button click
function ToggleMessageVisibility({ visible, onToggle }) {
  return (
    <button onClick={onToggle}>
      {visible ? "Masquer le message" : "Afficher le message"}
    </button>
  );
}

export default ToggleMessageVisibility;
