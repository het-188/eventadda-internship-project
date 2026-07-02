import { Link } from 'react-router-dom';
import './Logo.css';

export default function Logo({ className = '', variant = 'dark' }) {
  const nameImgSrc = variant === 'light' ? '/name-wh.png' : '/name.png';
  return (
    <Link to="/" className={`eventadda-logo ${className}`} aria-label="EventAdda Home">
      <img src="/logo.png" alt="Logo" className="ea-logo-img" onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextSibling.nextSibling.style.display = 'flex';
      }} />
      <img src={nameImgSrc} alt="EventAdda" className="ea-name-img" onError={(e) => {
        e.target.style.display = 'none';
      }} />
      <div className="ea-logo-fallback" style={{ display: 'none' }}>
        EA
      </div>
    </Link>
  );
}
