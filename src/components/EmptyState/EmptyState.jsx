import { Search } from 'lucide-react';
import './EmptyState.css';
import Button from '../Button/Button';

export default function EmptyState({ icon: Icon = Search, title, message, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><Icon size={48} strokeWidth={1.2} /></div>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-message">{message}</p>
      {actionLabel && <Button onClick={onAction}>{actionLabel}</Button>}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong', onRetry }) {
  return (
    <div className="empty-state">
      <div className="empty-icon error-icon">!</div>
      <h3 className="empty-title">Oops!</h3>
      <p className="empty-message">{message}</p>
      {onRetry && <Button onClick={onRetry}>Try Again</Button>}
    </div>
  );
}
