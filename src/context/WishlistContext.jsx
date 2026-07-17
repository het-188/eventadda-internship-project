import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  // Load user-specific wishlist when user changes
  useEffect(() => {
    if (user && user.email) {
      const saved = localStorage.getItem(`eventadda_wishlist_${user.email.toLowerCase()}`);
      setWishlist(saved ? JSON.parse(saved) : []);
    } else {
      setWishlist([]);
    }
  }, [user]);

  // Save user-specific wishlist when it changes
  useEffect(() => {
    if (user && user.email) {
      localStorage.setItem(`eventadda_wishlist_${user.email.toLowerCase()}`, JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  const toggleWishlist = (eventId) => {
    if (!user) return;
    setWishlist(prev => 
      prev.includes(eventId) ? prev.filter(id => id !== eventId) : [...prev, eventId]
    );
  };

  const isBookmarked = (eventId) => wishlist.includes(eventId);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isBookmarked }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
