import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import DataDisplay from './components/DataDisplay';
import { fetchUsers } from './actions/userActions';
import { UserContext } from './context/UserContext';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const [localState, setLocalState] = useState({ count: 0 });
  const globalUsers = useSelector(state => state.users);
  const [appData, setAppData] = useState([]);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => setAppData(data));
  }, []);

  const handleClick = () => {
    setLocalState(prev => ({ ...prev, count: prev.count + 1 }));
  };

  return (
    <UserContext.Provider value={{ users: globalUsers, updateUsers: () => {} }}>
      <div className="App">
        <header className="App-header">
          <h1>User Management System</h1>
          <button onClick={handleClick}>Count: {localState.count}</button>
        </header>
        <UserList />
        <UserForm />
        <DataDisplay data={appData} />
      </div>
    </UserContext.Provider>
  );
}

export default App;
