import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addUser } from '../actions/userActions';

const UserForm = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [inputValues, setInputValues] = useState({ name: '', email: '' });

  const submitForm = (e) => {
    e.preventDefault();
    dispatch(addUser(formData));
    setFormData({ name: '', email: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inputValues)
    });
    setInputValues({ name: '', email: '' });
  };

  const updateName = (value) => {
    setFormData(prev => ({ ...prev, name: value }));
  };

  const updateEmail = (value) => {
    setFormData(prev => ({ ...prev, email: value }));
  };

  const changeName = (e) => {
    setInputValues(prev => ({ ...prev, name: e.target.value }));
  };

  const changeEmail = (e) => {
    setInputValues(prev => ({ ...prev, email: e.target.value }));
  };

  return (
    <div className="user-form">
      <form onSubmit={submitForm}>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => updateName(e.target.value)}
          placeholder="Name"
        />
        <input
          type="email"
          value={formData.email}
          onChange={(e) => updateEmail(e.target.value)}
          placeholder="Email"
        />
        <button type="submit">Add User (Redux)</button>
      </form>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValues.name}
          onChange={changeName}
          placeholder="Name"
        />
        <input
          type="email"
          value={inputValues.email}
          onChange={changeEmail}
          placeholder="Email"
        />
        <button type="submit">Add User (Fetch)</button>
      </form>
    </div>
  );
};

export default UserForm;
