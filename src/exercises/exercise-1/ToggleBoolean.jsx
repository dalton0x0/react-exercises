// Toggles the boolean value via a button click
function ToggleBoolean({ visible, onToggle }) {
  return (
    <button onClick={onToggle}>
      {visible ? "Masquer" : "Afficher"}
    </button>
  );
}

export default ToggleBoolean;
