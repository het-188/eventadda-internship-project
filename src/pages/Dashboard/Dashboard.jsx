import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Ticket, Calendar, Heart, Award, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import EventCard from '../../components/EventCard/EventCard';
import Badge from '../../components/Badge/Badge';
import { PageLoader } from '../../components/Loader/Loader';
import { formatDate } from '../../utils';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [upcoming, setUpcoming] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getDashboardStats(),
      api.getBookings(),
      api.getEvents()
    ]).then(([s, b, e]) => {
      setStats(s);
      setUpcoming(b.filter(x => x.status === 'confirmed').slice(0, 3));
      setRecommended(e.slice(0, 4));
      setLoading(false);
    });
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Welcome back, {user?.name.split(' ')[0]}!</h1>
          <p className="dashboard-subtitle">Here is what is happening with your events.</p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{background: 'var(--color-primary-light)', color: 'var(--color-primary)'}}><Ticket size={24} /></div>
            <div className="stat-info">
              <span className="stat-value">{stats.totalBookings}</span>
              <span className="stat-label">Total Bookings</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{background: 'var(--color-success-light)', color: 'var(--color-success)'}}><Calendar size={24} /></div>
            <div className="stat-info">
              <span className="stat-value">{stats.upcoming}</span>
              <span className="stat-label">Upcoming Events</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{background: 'var(--color-danger-light)', color: 'var(--color-danger)'}}><Heart size={24} /></div>
            <div className="stat-info">
              <span className="stat-value">{stats.wishlist}</span>
              <span className="stat-label">Saved Events</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{background: 'var(--color-warning-light)', color: 'var(--color-warning)'}}><Award size={24} /></div>
            <div className="stat-info">
              <span className="stat-value">{stats.rewards}</span>
              <span className="stat-label">Reward Points</span>
            </div>
          </div>
        </div>

        <div className="dashboard-layout">
          <div className="dashboard-main">
            {/* Upcoming Bookings */}
            <div className="dashboard-section">
              <div className="section-header-row">
                <h2 className="section-title">Upcoming Bookings</h2>
                <Link to="/bookings" className="section-link">View all <ArrowRight size={16} /></Link>
              </div>
              <div className="upcoming-list">
                {upcoming.length === 0 ? (
                  <p className="empty-text">No upcoming bookings.</p>
                ) : (
                  upcoming.map(booking => (
                    <div key={booking.id} className="upcoming-card">
                      <div className="uc-date">
                        <span className="uc-month">{new Date(booking.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                        <span className="uc-day">{new Date(booking.date).getDate()}</span>
                      </div>
                      <div className="uc-info">
                        <Link to={`/events/${booking.eventId}`} className="uc-title">{booking.eventTitle}</Link>
                        <span className="uc-meta">{formatDate(booking.date)} · {booking.seats.length} Tickets</span>
                      </div>
                      <Badge variant="success">Confirmed</Badge>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Recommended */}
            <div className="dashboard-section">
              <h2 className="section-title">Recommended for you</h2>
              <div className="recommended-grid">
                {recommended.map(event => (
                  <EventCard key={event.id} event={event} compact onBookmark={() => {}} />
                ))}
              </div>
            </div>
          </div>

          <aside className="dashboard-sidebar">
            <div className="account-completion">
              <h3>Profile Completion</h3>
              <div className="completion-bar"><div className="completion-fill" style={{width: '80%'}} /></div>
              <p>80% complete. Add your phone number to secure your account.</p>
              <Link to="/profile" className="completion-link">Update Profile</Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
