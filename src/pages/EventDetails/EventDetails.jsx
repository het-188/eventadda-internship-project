import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Star, Users, Share2, Bookmark, ChevronLeft, Minus, Plus, Tag } from 'lucide-react';
import { api } from '../../services/api';
import { useBooking } from '../../context/BookingContext';
import Button from '../../components/Button/Button';
import Badge from '../../components/Badge/Badge';
import Tabs from '../../components/Tabs/Tabs';
import Accordion from '../../components/Accordion/Accordion';
import EventCard from '../../components/EventCard/EventCard';
import { PageLoader } from '../../components/Loader/Loader';
import { CATEGORIES } from '../../constants';
import { formatDate, formatTime, formatCurrency, getSeatsLeft } from '../../utils';
import './EventDetails.css';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setEvent, setTicketType, ticketType, quantity, setQuantity } = useBooking();
  const [event, setEventData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [related, setRelated] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.getEventById(id).then(data => {
      setEventData(data);
      if (data) {
        setEvent(data);
        setSelectedTicket(data.ticketTypes[0]);
        setTicketType(data.ticketTypes[0]);
      }
      setLoading(false);
    });
    api.getEvents().then(events => setRelated(events.filter(e => e.id !== id).slice(0, 4)));
  }, [id]);

  if (loading) return <PageLoader />;
  if (!event) return <div className="container" style={{padding:'80px 0',textAlign:'center'}}><h2>Event not found</h2><Link to="/events">Browse events</Link></div>;

  const category = CATEGORIES.find(c => c.id === event.category);
  const seatsLeft = event.totalSeats - event.bookedSeats;
  const subtotal = (selectedTicket?.price || 0) * quantity;
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const total = subtotal + tax;

  const handleBookNow = () => {
    setTicketType(selectedTicket);
    navigate(`/events/${id}/seats`);
  };

  const tabs = [
    { id: 'about', label: 'About', content: (
      <div className="detail-about">
        <p>{event.description}</p>
        {event.speakers.length > 0 && (
          <div className="detail-speakers">
            <h4>Speakers & Performers</h4>
            <div className="speakers-list">
              {event.speakers.map((s, i) => (
                <div key={i} className="speaker-item">
                  <div className="speaker-avatar">{s.name[0]}</div>
                  <div><div className="speaker-name">{s.name}</div><div className="speaker-role">{s.role}</div></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )},
    { id: 'agenda', label: 'Agenda', content: (
      <div className="detail-agenda">
        {event.agenda.map((item, i) => (
          <div key={i} className="agenda-item">
            <span className="agenda-time">{item.time}</span>
            <div className="agenda-dot" />
            <span className="agenda-title">{item.title}</span>
          </div>
        ))}
      </div>
    )},
    { id: 'venue', label: 'Venue', content: (
      <div className="detail-venue">
        <h4>{event.venue}</h4>
        <p className="venue-address">{event.address}</p>
        <div className="venue-map">
          <div className="map-placeholder"><MapPin size={32} /><span>Map View</span></div>
        </div>
      </div>
    )},
    { id: 'reviews', label: 'Reviews', count: event.reviews.length, content: (
      <div className="detail-reviews">
        {event.reviews.length === 0 ? <p className="no-reviews">No reviews yet.</p> :
          event.reviews.map((r, i) => (
            <div key={i} className="review-item">
              <div className="review-header">
                <div className="review-avatar">{r.user[0]}</div>
                <div><div className="review-user">{r.user}</div>
                <div className="review-stars">{Array(r.rating).fill(0).map((_, j) => <Star key={j} size={12} fill="#F59E0B" stroke="#F59E0B" />)}</div></div>
              </div>
              <p className="review-text">{r.comment}</p>
            </div>
          ))
        }
      </div>
    )},
  ];

  return (
    <div className="event-details">
      {/* Banner */}
      <div className="detail-banner">
        <img src={event.image} alt={event.title} />
        <div className="banner-overlay">
          <div className="container">
            <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft size={20} /> Back</button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="detail-layout">
          {/* Main Content */}
          <div className="detail-main">
            <div className="detail-header">
              <Badge variant="primary" size="lg">{category?.name}</Badge>
              <h1 className="detail-title">{event.title}</h1>
              <div className="detail-meta">
                <span className="detail-meta-item"><Calendar size={16} />{formatDate(event.date)}</span>
                <span className="detail-meta-item"><Clock size={16} />{formatTime(event.time)} · {event.duration}</span>
                <span className="detail-meta-item"><MapPin size={16} />{event.venue}, {event.city}</span>
              </div>
              <div className="detail-organizer">
                <span className="organizer-label">Organized by</span>
                <span className="organizer-name">{event.organizer}</span>
              </div>
              <div className="detail-stats">
                <span className="stat"><Star size={16} fill="#F59E0B" stroke="#F59E0B" /><strong>{event.rating}</strong> ({event.reviewCount} reviews)</span>
                <span className="stat"><Users size={16} />{seatsLeft > 0 ? `${seatsLeft} seats left` : 'Sold Out'}</span>
              </div>
              <div className="detail-actions">
                <Button variant="ghost" size="sm" icon={Share2}>Share</Button>
                <Button variant="ghost" size="sm" icon={Bookmark}>Save</Button>
              </div>
            </div>

            <Tabs tabs={tabs} defaultTab="about" />

            {/* FAQs */}
            {event.faqs.length > 0 && (
              <div className="detail-section">
                <h3 className="detail-section-title">Frequently Asked Questions</h3>
                <Accordion items={event.faqs} />
              </div>
            )}
          </div>

          {/* Booking Sidebar */}
          <aside className="detail-sidebar">
            <div className="booking-panel">
              <h3 className="booking-title">Get Tickets</h3>

              {/* Ticket Types */}
              <div className="ticket-types">
                {event.ticketTypes.map(tt => (
                  <button key={tt.id} className={`ticket-option ${selectedTicket?.id === tt.id ? 'selected' : ''}`}
                    onClick={() => { setSelectedTicket(tt); setTicketType(tt); }}>
                    <div className="ticket-info">
                      <span className="ticket-name">{tt.name}</span>
                      <span className="ticket-price">{formatCurrency(tt.price)}</span>
                    </div>
                    <div className={`ticket-radio ${selectedTicket?.id === tt.id ? 'checked' : ''}`} />
                  </button>
                ))}
              </div>

              {/* Quantity */}
              <div className="quantity-control">
                <span className="quantity-label">Quantity</span>
                <div className="quantity-btns">
                  <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1}><Minus size={16} /></button>
                  <span className="qty-value">{quantity}</span>
                  <button className="qty-btn" onClick={() => setQuantity(Math.min(10, quantity + 1))} disabled={quantity >= 10}><Plus size={16} /></button>
                </div>
              </div>

              {/* Price Summary */}
              <div className="price-summary">
                <div className="price-row"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                <div className="price-row"><span>Service fee</span><span>{formatCurrency(tax)}</span></div>
                <div className="price-row price-total"><span>Total</span><span>{formatCurrency(total)}</span></div>
              </div>

              <Button fullWidth size="lg" onClick={handleBookNow} disabled={seatsLeft <= 0}>
                {seatsLeft <= 0 ? 'Sold Out' : 'Select Seats'}
              </Button>
              <p className="booking-note">Free cancellation up to 24h before the event</p>
            </div>
          </aside>
        </div>

        {/* Related Events */}
        {related.length > 0 && (
          <div className="detail-section" style={{ marginTop: 'var(--space-10)' }}>
            <h3 className="detail-section-title">You Might Also Like</h3>
            <div className="related-grid">
              {related.map(e => <EventCard key={e.id} event={e} compact onBookmark={() => {}} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
