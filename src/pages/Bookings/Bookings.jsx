import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Download, XCircle, ChevronRight, Search } from 'lucide-react';
import { api } from '../../services/api';
import Tabs from '../../components/Tabs/Tabs';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import { PageLoader } from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import { formatDate, formatCurrency } from '../../utils';
import './Bookings.css';

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBookings().then(data => { setBookings(data); setLoading(false); });
  }, []);

  if (loading) return <PageLoader />;

  const filterBookings = (status) => {
    if (status === 'all') return bookings;
    return bookings.filter(b => b.status === status);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed': return <Badge variant="success">Confirmed</Badge>;
      case 'completed': return <Badge variant="default">Completed</Badge>;
      case 'cancelled': return <Badge variant="danger">Cancelled</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  const renderTable = (data) => {
    if (data.length === 0) return <EmptyState title="No bookings found" message="You do not have any bookings in this category yet." />;

    return (
      <div className="bookings-table-wrapper">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Event</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map(booking => (
              <tr key={booking.id}>
                <td className="col-id">{booking.id}</td>
                <td className="col-event">
                  <Link to={`/events/${booking.eventId}`}>{booking.eventTitle}</Link>
                </td>
                <td className="col-date">{formatDate(booking.date)}</td>
                <td className="col-amount">{formatCurrency(booking.amount)}</td>
                <td className="col-status">{getStatusBadge(booking.status)}</td>
                <td className="col-actions">
                  {booking.status === 'confirmed' && (
                    <>
                      <Button variant="ghost" size="sm" icon={Download} aria-label="Download Ticket" />
                      <Button variant="ghost" size="sm" icon={XCircle} className="action-cancel" aria-label="Cancel Booking" />
                    </>
                  )}
                  <Link to={`/events/${booking.eventId}`} className="action-view">View <ChevronRight size={16} /></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile View */}
        <div className="bookings-mobile">
          {data.map(booking => (
            <div key={booking.id} className="booking-mobile-card">
              <div className="bmc-header">
                <span className="bmc-id">{booking.id}</span>
                {getStatusBadge(booking.status)}
              </div>
              <Link to={`/events/${booking.eventId}`} className="bmc-title">{booking.eventTitle}</Link>
              <div className="bmc-details">
                <div className="bmc-row"><span>Date</span><span>{formatDate(booking.date)}</span></div>
                <div className="bmc-row"><span>Amount</span><span>{formatCurrency(booking.amount)} ({booking.quantity} tickets)</span></div>
              </div>
              <div className="bmc-actions">
                {booking.status === 'confirmed' && (
                  <>
                    <Button variant="outline" size="sm" icon={Download}>Ticket</Button>
                    <Button variant="outline" size="sm" className="action-cancel">Cancel</Button>
                  </>
                )}
                <Link to={`/events/${booking.eventId}`} className="bmc-view">Details</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const tabs = [
    { id: 'all', label: 'All Bookings', count: bookings.length, content: renderTable(filterBookings('all')) },
    { id: 'upcoming', label: 'Upcoming', count: filterBookings('confirmed').length, content: renderTable(filterBookings('confirmed')) },
    { id: 'completed', label: 'Completed', count: filterBookings('completed').length, content: renderTable(filterBookings('completed')) },
    { id: 'cancelled', label: 'Cancelled', count: filterBookings('cancelled').length, content: renderTable(filterBookings('cancelled')) },
  ];

  return (
    <div className="bookings-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">My Bookings</h1>
          <p className="page-subtitle">View and manage your event tickets.</p>
        </div>
        <Tabs tabs={tabs} defaultTab="upcoming" />
      </div>
    </div>
  );
}
