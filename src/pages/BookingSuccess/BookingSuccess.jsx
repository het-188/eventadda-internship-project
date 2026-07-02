import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Download, CalendarPlus, Share2, LayoutDashboard } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import Button from '../../components/Button/Button';
import { generateBookingId, formatCurrency } from '../../utils';
import './BookingSuccess.css';

export default function BookingSuccess() {
  const navigate = useNavigate();
  const { selectedEvent, selectedSeats, ticketType, reset } = useBooking();
  const bookingId = generateBookingId();

  useEffect(() => { return () => reset(); }, []);

  return (
    <div className="success-page">
      <div className="container">
        <div className="success-card">
          <div className="success-icon"><CheckCircle size={56} /></div>
          <h1 className="success-title">Booking Confirmed!</h1>
          <p className="success-subtitle">Your tickets have been booked successfully</p>

          <div className="success-details">
            <div className="success-row"><span>Booking ID</span><strong>{bookingId}</strong></div>
            {selectedEvent && <div className="success-row"><span>Event</span><strong>{selectedEvent.title}</strong></div>}
            {selectedSeats.length > 0 && <div className="success-row"><span>Seats</span><strong>{selectedSeats.join(', ')}</strong></div>}
            {ticketType && <div className="success-row"><span>Ticket Type</span><strong>{ticketType.name}</strong></div>}
            {ticketType && <div className="success-row"><span>Amount</span><strong>{formatCurrency(ticketType.price * selectedSeats.length)}</strong></div>}
          </div>

          <div className="success-qr">
            <div className="qr-placeholder">
              <div className="qr-grid">
                {Array(49).fill(0).map((_, i) => <div key={i} className={`qr-cell ${Math.random() > 0.5 ? 'filled' : ''}`} />)}
              </div>
            </div>
            <p className="qr-hint">Scan at entry</p>
          </div>

          <div className="success-actions">
            <Button variant="outline" icon={Download}>Download Ticket</Button>
            <Button variant="outline" icon={CalendarPlus}>Add to Calendar</Button>
            <Button variant="outline" icon={Share2}>Share Event</Button>
          </div>

          <Button size="lg" icon={LayoutDashboard} onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
        </div>
      </div>
    </div>
  );
}
