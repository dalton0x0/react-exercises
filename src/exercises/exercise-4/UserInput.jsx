// Text input that allows the user to enter a username
function UserInput({ value, onChange }) {
  return (
    <div>
      <label htmlFor="username-input">Nom d'utilisateur : </label>
      <input
        id="username-input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Entrez un nom d'utilisateur"
      />
    </div>
  );
}

export default UserInput;
