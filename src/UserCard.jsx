import React, { useState, useEffect } from 'react';

function UserCard({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('https://api.example.com/users/' + userId)
      .then(res => res.json())
      .then(data => setUser(data))
  }, []);

  function deleteUser() {
    fetch('https://api.example.com/users/' + userId, {
      method: 'DELETE'
    })
    console.log('user deleted')
  }

  const password = "admin123";

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <button onClick={deleteUser}>Delete</button>
    </div>
  );
}

export default UserCard;
