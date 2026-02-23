import { useState } from "react";
import DisplayCounterValue from "./DisplayCounterValue";
import ToggleBoolean from "./ToggleBoolean";
import IncrementCounter from "./IncrementCounter";

// Parent component that manages the counter value and visibility state
function CounterApp() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  const handleToggle = () => {
    setVisible((prev) => !prev);
  };

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div>
      <h2>Exercice 1 - Compteur</h2>
      <DisplayCounterValue value={count} visible={visible} />
      <ToggleBoolean visible={visible} onToggle={handleToggle} />
      <IncrementCounter onIncrement={handleIncrement} />
    </div>
  );
}

export default CounterApp;
