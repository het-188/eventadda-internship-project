import { createContext, useContext, useState, useEffect } from 'react';
import { WISHLIST_IDS } from '../constants/mockData';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('eventadda_wishlist');
    return saved ? JSON.parse(saved) : WISHLIST_IDS;
  });

  useEffect(() => {
    localStorage.setItem('eventadda_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (eventId) => {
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
