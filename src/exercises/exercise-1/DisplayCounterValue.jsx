// Displays the counter value only when visible is true
function DisplayCounterValue({ value, visible }) {
  if (!visible) {
    return null;
  }

  return <p>Valeur du compteur : {value}</p>;
}

export default DisplayCounterValue;
