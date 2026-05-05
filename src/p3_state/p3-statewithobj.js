import React, { useState } from 'react';

function P3UserProfile() {
  
  const [user, setUser] = useState({
    name: 'John Doe',
    age: 30
  });

  const updateName = () => {
    setUser((prevUser) => ({
      ...prevUser, // Spread the previous state
      name: 'Jane Smith' // Update the name
    }));
  };

  return (
    <div>
      <h1>{user.name}, Age: {user.age}</h1>
      <button onClick={updateName}>Change Name</button>
    </div>
  );
}

export default P3UserProfile;
