import UserStatus from "./UserStatus";

// Displays a list of users with their online status
function UserList({ users }) {
  if (users.length === 0) {
    return <p>Aucun utilisateur a afficher.</p>;
  }

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} - <UserStatus isOnline={user.isOnline} />
        </li>
      ))}
    </ul>
  );
}

export default UserList;
