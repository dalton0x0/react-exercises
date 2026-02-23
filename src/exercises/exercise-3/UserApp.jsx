import { useState } from "react";
import UserList from "./UserList";
import OnlineFilter from "./OnlineFilter";

const INITIAL_USERS = [
  { id: 1, name: "Alice", isOnline: true },
  { id: 2, name: "Bob", isOnline: false },
  { id: 3, name: "Charlie", isOnline: true },
  { id: 4, name: "David", isOnline: false },
  { id: 5, name: "Eve", isOnline: true },
];

// Parent component that manages the user list and the online filter state
function UserApp() {
  const [onlineOnly, setOnlineOnly] = useState(false);

  const handleToggleFilter = () => {
    setOnlineOnly((prev) => !prev);
  };

  const filteredUsers = onlineOnly
    ? INITIAL_USERS.filter((user) => user.isOnline)
    : INITIAL_USERS;

  return (
    <div>
      <h2>Exercice 3 - Liste d'utilisateurs</h2>
      <OnlineFilter onlineOnly={onlineOnly} onToggle={handleToggleFilter} />
      <UserList users={filteredUsers} />
    </div>
  );
}

export default UserApp;
