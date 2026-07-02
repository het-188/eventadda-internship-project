import './Badge.css';
import { classNames } from '../../utils';

export default function Badge({ children, variant = 'default', size = 'md', className }) {
  return (
    <span className={classNames('badge', `badge-${variant}`, `badge-${size}`, className)}>
      {children}
    </span>
  );
}
