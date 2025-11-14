import React, { createContext, useState } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authTokens, setAuthTokens] = useState(null);

  const login = async (email, password) => {
    const response = await axios.post('http://localhost:8000/api/login', {
      username: email,
      password: password,
    });
    setAuthTokens(response.data);
    localStorage.setItem('authTokens', JSON.stringify(response.data));
  };

  const logout = () => {
    setAuthTokens(null);
    localStorage.removeItem('authTokens');
  };

  const contextData = {
    authTokens,
    setAuthTokens,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextData}>
      {children}
    </AuthContext.Provider>
  );
};