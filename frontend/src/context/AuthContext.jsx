import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if auth is stored
    const storedAuth = localStorage.getItem('modeLaneAuth');
    if (storedAuth) {
      try {
        const parsed = JSON.parse(storedAuth);
        setUser(parsed);
      } catch (err) {
        console.error('Failed to parse auth from localStorage', err);
        localStorage.removeItem('modeLaneAuth');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    setUser(data);
    localStorage.setItem('modeLaneAuth', JSON.stringify(data));
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    setUser(data);
    localStorage.setItem('modeLaneAuth', JSON.stringify(data));
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('modeLaneAuth');
  };

  const updateProfile = async (userData) => {
    const { data } = await api.put('/auth/profile', userData);
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem('modeLaneAuth', JSON.stringify(updated));
    return updated;
  };

  const addAddress = async (addressData) => {
    const { data } = await api.post('/auth/address', addressData);
    const updated = { ...user, addresses: data };
    setUser(updated);
    localStorage.setItem('modeLaneAuth', JSON.stringify(updated));
    return data;
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
