// Displays an error message only when hasError is true
function DisplayError({ message, hasError }) {
  if (!hasError) {
    return null;
  }

  return <p style={{ color: "red" }}>{message}</p>;
}

export default DisplayError;
