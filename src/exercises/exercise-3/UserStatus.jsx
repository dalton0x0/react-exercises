// Displays the online status of a user
function UserStatus({ isOnline }) {
  if (isOnline) {
    return <span>En ligne</span>;
  }

  return <span>Hors ligne</span>;
}

export default UserStatus;
