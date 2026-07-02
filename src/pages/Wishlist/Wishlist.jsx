import { useState, useEffect } from 'react';
import { Heart, Search } from 'lucide-react';
import { api } from '../../services/api';
import { useWishlist } from '../../context/WishlistContext';
import EventCard from '../../components/EventCard/EventCard';
import { EventCardSkeleton } from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';

export default function Wishlist() {
  const { wishlist } = useWishlist();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getEvents().then(allEvents => {
      setEvents(allEvents.filter(e => wishlist.includes(e.id)));
      setLoading(false);
    });
  }, [wishlist]);

  return (
    <div className="container" style={{ padding: 'var(--space-10) 0', minHeight: '60vh' }}>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>Saved Events</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Events you've bookmarked for later.</p>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
          {Array(4).fill(0).map((_, i) => <EventCardSkeleton key={i} />)}
        </div>
      ) : events.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          message="You haven't saved any events yet. Click the heart icon on any event to save it here."
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
          {events.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
