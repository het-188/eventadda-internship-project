import { EVENTS, BOOKINGS, USER_PROFILE, WISHLIST_IDS, TESTIMONIALS } from '../constants/mockData';
import { CATEGORIES } from '../constants';

const delay = (ms = 400) => new Promise(r => setTimeout(r, ms));

export const api = {
  async getEvents(filters = {}) {
    await delay();
    let results = [...EVENTS];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      results = results.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.organizer.toLowerCase().includes(q) ||
        e.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (filters.category) results = results.filter(e => e.category === filters.category);
    if (filters.city) results = results.filter(e => e.city === filters.city);
    if (filters.priceRange) {
      const { min, max } = filters.priceRange;
      results = results.filter(e => e.price >= min && (max === Infinity || e.price <= max));
    }
    if (filters.sort) {
      const s = filters.sort;
      if (s === 'date-asc') results.sort((a, b) => new Date(a.date) - new Date(b.date));
      else if (s === 'date-desc') results.sort((a, b) => new Date(b.date) - new Date(a.date));
      else if (s === 'price-asc') results.sort((a, b) => a.price - b.price);
      else if (s === 'price-desc') results.sort((a, b) => b.price - a.price);
      else if (s === 'rating') results.sort((a, b) => b.rating - a.rating);
      else if (s === 'popularity') results.sort((a, b) => b.bookedSeats - a.bookedSeats);
    }
    return results;
  },

  async getEventById(id) {
    await delay(300);
    return EVENTS.find(e => e.id === id) || null;
  },

  async getFeaturedEvents() {
    await delay(300);
    return EVENTS.filter(e => e.featured);
  },

  async getCategories() {
    await delay(200);
    return CATEGORIES;
  },

  async getBookings() {
    await delay();
    const sessionUser = localStorage.getItem('session_user');
    if (!sessionUser) return [];
    const email = JSON.parse(sessionUser).email.toLowerCase();
    return JSON.parse(localStorage.getItem(`bookings_${email}`) || '[]');
  },

  async getProfile() {
    await delay(200);
    const sessionUser = localStorage.getItem('session_user');
    return sessionUser ? JSON.parse(sessionUser) : null;
  },

  async getWishlist() {
    await delay(300);
    const sessionUser = localStorage.getItem('session_user');
    if (!sessionUser) return [];
    const email = JSON.parse(sessionUser).email.toLowerCase();
    const wishlistIds = JSON.parse(localStorage.getItem(`eventadda_wishlist_${email}`) || '[]');
    return EVENTS.filter(e => wishlistIds.includes(e.id));
  },

  async getTestimonials() {
    await delay(200);
    return TESTIMONIALS;
  },

  async searchEvents(query) {
    await delay(250);
    if (!query) return [];
    const q = query.toLowerCase();
    return EVENTS.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.venue.toLowerCase().includes(q) ||
      e.city.toLowerCase().includes(q) ||
      e.tags.some(t => t.toLowerCase().includes(q))
    ).slice(0, 5);
  },

  async createBooking(data) {
    await delay(800);
    const sessionUser = localStorage.getItem('session_user');
    if (!sessionUser) {
      throw new Error('User not logged in');
    }
    const email = JSON.parse(sessionUser).email.toLowerCase();
    
    // Generate Booking ID
    const bookingId = `BK-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`;
    
    const newBooking = {
      id: bookingId,
      eventId: data.eventId,
      eventTitle: data.eventTitle,
      date: data.date,
      seats: data.seats,
      ticketType: data.ticketType,
      quantity: data.quantity,
      amount: data.amount,
      status: 'confirmed',
      bookedAt: new Date().toISOString()
    };
    
    const userBookings = JSON.parse(localStorage.getItem(`bookings_${email}`) || '[]');
    userBookings.unshift(newBooking); // Add new booking to front
    localStorage.setItem(`bookings_${email}`, JSON.stringify(userBookings));
    
    return { success: true, bookingId };
  },

  async login(email, password) {
    await delay(500);
    const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
    const matchedUser = registeredUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (matchedUser) {
      const userSession = { ...matchedUser };
      delete userSession.password;
      return { success: true, user: userSession };
    }
    return { success: false, error: 'Invalid credentials' };
  },

  async register(data) {
    await delay(500);
    const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
    if (registeredUsers.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      throw new Error('Email is already registered');
    }
    const newUser = {
      name: data.name,
      email: data.email,
      password: data.password,
      phone: data.phone || '',
      city: data.city || 'Mumbai',
      joinDate: new Date().toISOString().split('T')[0]
    };
    registeredUsers.push(newUser);
    localStorage.setItem('registered_users', JSON.stringify(registeredUsers));
    return { success: true, user: newUser };
  },

  async getDashboardStats() {
    await delay(300);
    const sessionUser = localStorage.getItem('session_user');
    if (!sessionUser) {
      return { totalBookings: 0, upcoming: 0, cancelled: 0, wishlist: 0, rewards: 0 };
    }
    const email = JSON.parse(sessionUser).email.toLowerCase();
    const userBookings = JSON.parse(localStorage.getItem(`bookings_${email}`) || '[]');
    const userWishlist = JSON.parse(localStorage.getItem(`eventadda_wishlist_${email}`) || '[]');
    
    return {
      totalBookings: userBookings.length,
      upcoming: userBookings.filter(b => b.status === 'confirmed').length,
      cancelled: userBookings.filter(b => b.status === 'cancelled').length,
      wishlist: userWishlist.length,
      rewards: userBookings.length * 20 // 20 points per booking
    };
  },
};
