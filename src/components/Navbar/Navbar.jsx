import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, User, LogIn, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useScrollDirection } from '../../hooks';
import Avatar from '../Avatar/Avatar';
import Logo from '../Logo/Logo';
import { NAV_LINKS } from '../../constants';
import { classNames } from '../../utils';
import './Navbar.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const scrolled = useScrollDirection();
  const location = useLocation();

  return (
    <header className={classNames('navbar', scrolled && 'navbar-scrolled')}>
      <div className="container navbar-inner">
        <Logo />

        <nav className={classNames('navbar-nav', mobileOpen && 'navbar-nav-open')}>
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to}
              className={classNames('nav-link', location.pathname === link.to && 'nav-link-active')}
              onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="nav-mobile-auth">
            {isAuthenticated ? (
              <>
                <Link to="/wishlist" className="nav-link" onClick={() => setMobileOpen(false)}>Saved Events</Link>
                <Link to="/profile" className="nav-link" onClick={() => setMobileOpen(false)}>Profile</Link>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link" onClick={() => setMobileOpen(false)}>Login</Link>
                <Link to="/register" className="nav-link" onClick={() => setMobileOpen(false)}>Register</Link>
              </>
            )}
          </div>
        </nav>

        <div className="navbar-actions">
          <Link to="/events" className="nav-icon-btn" aria-label="Search events">
            <Search size={20} />
          </Link>
          {isAuthenticated && (
            <Link to="/wishlist" className="nav-icon-btn" aria-label="Saved events">
              <Heart size={20} />
            </Link>
          )}
          {isAuthenticated ? (
            <Link to="/profile" className="nav-avatar-link">
              <Avatar name={user?.name} src={user?.avatar} size="sm" />
            </Link>
          ) : (
            <Link to="/login" className="nav-login-btn">
              <LogIn size={16} />
              <span>Login</span>
            </Link>
          )}
          <button className="nav-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {mobileOpen && <div className="nav-overlay" onClick={() => setMobileOpen(false)} />}
    </header>
  );
}
