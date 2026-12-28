import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import api from '../services/api';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('modeLaneWishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync with backend if logged in
  useEffect(() => {
    const fetchWishlist = async () => {
      if (user) {
        try {
          const { data } = await api.get('/auth/wishlist');
          if (Array.isArray(data)) {
            setWishlist(data);
          }
        } catch (err) {
          console.error('Error fetching backend wishlist', err);
        }
      }
    };
    fetchWishlist();
  }, [user]);

  useEffect(() => {
    localStorage.setItem('modeLaneWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = async (product) => {
    const exists = wishlist.some((item) => (item._id || item) === product._id);

    if (exists) {
      setWishlist((prev) => prev.filter((item) => (item._id || item) !== product._id));
    } else {
      setWishlist((prev) => [...prev, product]);
    }

    if (user) {
      try {
        await api.post(`/auth/wishlist/${product._id}`);
      } catch (err) {
        console.error('Failed to sync wishlist with backend', err);
      }
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => (item._id || item) === productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isInWishlist,
        wishlistCount: wishlist.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
