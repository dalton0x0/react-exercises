// Checkbox that toggles between showing all users or only online users
function OnlineFilter({ onlineOnly, onToggle }) {
  return (
    <div>
      <label htmlFor="online-filter">
        <input
          id="online-filter"
          type="checkbox"
          checked={onlineOnly}
          onChange={onToggle}
        />
        Afficher uniquement les utilisateurs en ligne
      </label>
    </div>
  );
}

export default OnlineFilter;
