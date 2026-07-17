import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import Logo from '../Logo/Logo';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo variant="light" />
            <p className="footer-desc">Discover and book amazing events happening near you. From concerts to conferences, we have got you covered.</p>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Explore</h4>
            <Link to="/events" className="footer-link">All Events</Link>
            <Link to="/categories" className="footer-link">Categories</Link>
            <Link to="/events?city=New+York" className="footer-link">New York Events</Link>
            <Link to="/events?city=Los+Angeles" className="footer-link">LA Events</Link>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Account</h4>
            <Link to="/dashboard" className="footer-link">Dashboard</Link>
            <Link to="/bookings" className="footer-link">My Bookings</Link>
            <Link to="/wishlist" className="footer-link">Wishlist</Link>
            <Link to="/profile" className="footer-link">Profile</Link>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Support</h4>
            <Link to="/help" className="footer-link">Help Center</Link>
            <Link to="/contact" className="footer-link">Contact Us</Link>
            <Link to="/privacy" className="footer-link">Privacy Policy</Link>
            <Link to="/terms" className="footer-link">Terms of Service</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} EventAdda. All rights reserved.</p>
          <p className="footer-credit">Designed &amp; Developed by Het Bakori</p>
          <div className="footer-social">
            <a href="#" aria-label="Twitter" className="footer-social-link">X</a>
            <a href="#" aria-label="Instagram" className="footer-social-link">IG</a>
            <a href="#" aria-label="LinkedIn" className="footer-social-link">in</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
