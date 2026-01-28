import axios from 'axios';

export const fetchUsers = () => {
  return async (dispatch) => {
    dispatch({ type: 'FETCH_USERS_START' });
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      dispatch({ type: 'FETCH_USERS_SUCCESS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'FETCH_USERS_FAILURE', payload: error.message });
    }
  };
};

export const addUser = (userData) => {
  return async (dispatch) => {
    try {
      const response = await axios.post('https://jsonplaceholder.typicode.com/users', userData);
      dispatch({ type: 'ADD_USER', payload: response.data });
    } catch (error) {
      dispatch({ type: 'ADD_USER_ERROR', payload: error.message });
    }
  };
};
