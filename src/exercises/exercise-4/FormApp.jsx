import { useState } from "react";
import DisplayError from "./DisplayError";
import UserInput from "./UserInput";
import SubmitButton from "./SubmitButton";

const MIN_LENGTH = 3;
const ERROR_MESSAGE = "Le nom d'utilisateur doit contenir au moins 3 caracteres.";

// Parent component that manages the input value, validation and error display
function FormApp() {
  const [username, setUsername] = useState("");
  const [hasError, setHasError] = useState(false);

  const isValid = username.length >= MIN_LENGTH;

  const handleChange = (value) => {
    setUsername(value);
    // Reset the error as soon as the user starts correcting the input
    if (hasError) {
      setHasError(false);
    }
  };

  const handleSubmit = () => {
    if (!isValid) {
      setHasError(true);
      return;
    }

    setHasError(false);
    alert(`Formulaire soumis avec le nom : ${username}`);
  };

  return (
    <div>
      <h2>Exercice 4 - Formulaire</h2>
      <UserInput value={username} onChange={handleChange} />
      <DisplayError message={ERROR_MESSAGE} hasError={hasError} />
      <SubmitButton isValid={isValid} onSubmit={handleSubmit} />
    </div>
  );
}

export default FormApp;
