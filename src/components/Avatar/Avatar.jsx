import './Avatar.css';
import { getInitials } from '../../utils';

export default function Avatar({ name, src, size = 'md' }) {
  if (src) {
    return <img src={src} alt={name} className={`avatar avatar-${size}`} />;
  }
  return (
    <div className={`avatar avatar-${size} avatar-initials`}>
      {getInitials(name || 'U')}
    </div>
  );
}
