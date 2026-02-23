// Submit button that is disabled when the form is invalid
function SubmitButton({ isValid, onSubmit }) {
  return (
    <button disabled={!isValid} onClick={onSubmit}>
      Soumettre
    </button>
  );
}

export default SubmitButton;
