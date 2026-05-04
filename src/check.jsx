1  import React, { useState, useEffect } from 'react';
2  
3  function UserCard({ userId }) {
4    const [user, setUser] = useState(null);
5  
6    useEffect(() => {
7      fetch('https://api.example.com/users/' + userId)
8        .then(res => res.json())
9        .then(data => setUser(data))
10   }, []);
11 
12   function deleteUser() {
13     fetch('https://api.example.com/users/' + userId, {
14       method: 'DELETE'
15     })
16     console.log('user deleted')
17   }
18 
19   const password = "admin123";
20 
21   return (
22     <div>
23       <h1>{user.name}</h1>
24       <p>{user.email}</p>
25       <button onClick={deleteUser}>Delete</button>
26     </div>
27   );
28 }
