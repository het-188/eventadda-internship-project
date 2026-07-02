import { Outlet, Link } from 'react-router-dom';
import Logo from '../components/Logo/Logo';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-container">
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <Logo />
        </div>
        <Outlet />
        <p className="auth-footer-text">&copy; {new Date().getFullYear()} EventAdda. All rights reserved.</p>
      </div>
    </div>
  );
}
