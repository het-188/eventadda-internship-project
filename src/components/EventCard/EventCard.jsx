import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, Star, Bookmark, Users } from 'lucide-react';
import Badge from '../Badge/Badge';
import { formatShortDate, formatTime, formatCurrency, getSeatsLeft } from '../../utils';
import { CATEGORIES } from '../../constants';
import { useWishlist } from '../../context/WishlistContext';
import './EventCard.css';

export default function EventCard({ event, compact = false }) {
  const category = CATEGORIES.find(c => c.id === event.category);
  const seatsLeft = getSeatsLeft(event.totalSeats, event.bookedSeats);
  const { isBookmarked, toggleWishlist } = useWishlist();
  const bookmarked = isBookmarked(event.id);

  return (
    <article className={`event-card ${compact ? 'event-card-compact' : ''}`}>
      <Link to={`/events/${event.id}`} className="event-card-image-link">
        <div className="event-card-image">
          <img src={event.image} alt={event.title} loading="lazy" />
          <div className="event-card-badges">
            <Badge variant="primary">{category?.name || event.category}</Badge>
            {event.price === 0 && <Badge variant="success">Free</Badge>}
          </div>
          <button className={`event-bookmark ${bookmarked ? 'bookmarked' : ''}`}
            onClick={e => { e.preventDefault(); e.stopPropagation(); toggleWishlist(event.id); }}
            aria-label={bookmarked ? 'Remove from wishlist' : 'Add to wishlist'}>
            <Bookmark size={18} fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </Link>
      <div className="event-card-content">
        <Link to={`/events/${event.id}`} className="event-card-title-link">
          <h3 className="event-card-title">{event.title}</h3>
        </Link>
        <div className="event-card-meta">
          <span className="event-meta-item"><Calendar size={14} />{formatShortDate(event.date)}</span>
          <span className="event-meta-item"><Clock size={14} />{formatTime(event.time)}</span>
        </div>
        <div className="event-card-meta">
          <span className="event-meta-item"><MapPin size={14} />{event.venue}, {event.city}</span>
        </div>
        <div className="event-card-footer">
          <div className="event-card-price">
            {event.price === 0 ? <span className="price-free">Free</span> : (
              <>
                <span className="price-label">From</span>
                <span className="price-value">{formatCurrency(event.price)}</span>
              </>
            )}
          </div>
          <div className="event-card-info">
            <span className="event-rating"><Star size={13} fill="#F59E0B" stroke="#F59E0B" />{event.rating}</span>
            <span className={`event-seats ${seatsLeft === 'Sold Out' ? 'sold-out' : ''}`}>{seatsLeft}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
