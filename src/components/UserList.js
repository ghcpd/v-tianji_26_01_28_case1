import React, { useState, useEffect, useContext } from 'react';
import { useSelector } from 'react-redux';
import { UserContext } from '../context/UserContext';
import axios from 'axios';

const UserList = () => {
  const reduxUsers = useSelector(state => state.users.items);
  const contextUsers = useContext(UserContext);
  const [componentUsers, setComponentUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const result = await axios.get('https://jsonplaceholder.typicode.com/users');
      setComponentUsers(result.data);
      setIsLoading(false);
    };
    loadData();
  }, []);

  const users = reduxUsers.length > 0 ? reduxUsers : componentUsers;
  const displayUsers = contextUsers.users?.length > 0 ? contextUsers.users : users;

  const handleUserClick = (user) => {
    console.log('User clicked:', user);
  };

  const onUserSelect = (user) => {
    console.log('User selected:', user);
  };

  if (isLoading) {
    return <div>Loading users...</div>;
  }

  return (
    <div className="user-list">
      <h2>Users</h2>
      {displayUsers.map(user => (
        <div 
          key={user.id} 
          onClick={() => handleUserClick(user)}
          onMouseDown={() => onUserSelect(user)}
        >
          {user.name} - {user.email}
        </div>
      ))}
    </div>
  );
};

export default UserList;
