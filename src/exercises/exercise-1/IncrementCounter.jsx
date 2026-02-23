// Increments the counter value via a button click
function IncrementCounter({ onIncrement }) {
  return (
    <button onClick={onIncrement}>
      Incrementer
    </button>
  );
}

export default IncrementCounter;
