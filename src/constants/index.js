export const CATEGORIES = [
  { id: 'music', name: 'Music', icon: 'Music', color: '#7C3AED' },
  { id: 'sports', name: 'Sports', icon: 'Trophy', color: '#059669' },
  { id: 'technology', name: 'Technology', icon: 'Cpu', color: '#2563EB' },
  { id: 'business', name: 'Business', icon: 'Briefcase', color: '#0891B2' },
  { id: 'comedy', name: 'Comedy', icon: 'Smile', color: '#D97706' },
  { id: 'workshop', name: 'Workshop', icon: 'Wrench', color: '#DC2626' },
  { id: 'education', name: 'Education', icon: 'GraduationCap', color: '#4F46E5' },
  { id: 'festival', name: 'Festival', icon: 'PartyPopper', color: '#DB2777' },
  { id: 'art', name: 'Art', icon: 'Palette', color: '#9333EA' },
  { id: 'networking', name: 'Networking', icon: 'Users', color: '#0D9488' },
  { id: 'health', name: 'Health', icon: 'Heart', color: '#E11D48' },
  { id: 'food', name: 'Food & Drink', icon: 'UtensilsCrossed', color: '#EA580C' },
  { id: 'gaming', name: 'Gaming', icon: 'Gamepad2', color: '#6D28D9' },
  { id: 'movies', name: 'Movies', icon: 'Film', color: '#1D4ED8' },
  { id: 'family', name: 'Family', icon: 'Baby', color: '#16A34A' },
];

export const CITIES = [
  'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad',
  'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur'
];

export const TICKET_TYPES = [
  { id: 'general', name: 'General Admission', description: 'Standard entry with access to all general areas' },
  { id: 'vip', name: 'VIP', description: 'Premium seating, complimentary drinks, and backstage access' },
  { id: 'premium', name: 'Premium', description: 'Best seats in the house with exclusive lounge access' },
];

export const PAYMENT_METHODS = [
  { id: 'card', name: 'Credit / Debit Card', icon: 'CreditCard' },
  { id: 'upi', name: 'UPI', icon: 'Smartphone' },
  { id: 'netbanking', name: 'Net Banking', icon: 'Building2' },
  { id: 'wallet', name: 'Digital Wallet', icon: 'Wallet' },
];

export const NAV_LINKS = [
  { to: '/events', label: 'Events' },
  { to: '/categories', label: 'Categories' },
  { to: '/bookings', label: 'My Bookings' },
  { to: '/dashboard', label: 'Dashboard' },
];

export const SORT_OPTIONS = [
  { value: 'date-asc', label: 'Date: Soonest' },
  { value: 'date-desc', label: 'Date: Latest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popularity', label: 'Most Popular' },
];

export const PRICE_RANGES = [
  { value: 'free', label: 'Free', min: 0, max: 0 },
  { value: 'under-500', label: 'Under ₹500', min: 0, max: 500 },
  { value: '500-1500', label: '₹500 — ₹1500', min: 500, max: 1500 },
  { value: '1500-3000', label: '₹1500 — ₹3000', min: 1500, max: 3000 },
  { value: '3000-plus', label: '₹3000+', min: 3000, max: Infinity },
];
