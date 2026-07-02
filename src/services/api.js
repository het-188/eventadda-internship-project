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
    return [...BOOKINGS];
  },

  async getProfile() {
    await delay(200);
    return { ...USER_PROFILE };
  },

  async getWishlist() {
    await delay(300);
    return EVENTS.filter(e => WISHLIST_IDS.includes(e.id));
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
    return { success: true, bookingId: `BK-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}` };
  },

  async login(email, password) {
    await delay(500);
    if (email && password) return { success: true, user: USER_PROFILE };
    return { success: false, error: 'Invalid credentials' };
  },

  async register(data) {
    await delay(500);
    return { success: true, user: { ...USER_PROFILE, ...data } };
  },

  async getDashboardStats() {
    await delay(300);
    return { totalBookings: BOOKINGS.length, upcoming: BOOKINGS.filter(b => b.status === 'confirmed').length, cancelled: BOOKINGS.filter(b => b.status === 'cancelled').length, wishlist: WISHLIST_IDS.length, rewards: 240 };
  },
};
