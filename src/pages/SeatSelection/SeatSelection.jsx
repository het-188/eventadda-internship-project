import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Info } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import Button from '../../components/Button/Button';
import { formatCurrency } from '../../utils';
import './SeatSelection.css';

const ROWS = ['A','B','C','D','E','F','G','H'];
const COLS = [1,2,3,4,5,6,7,8];

const RESERVED = ['A3','A4','B6','C1','C2','D5','E3','E4','F7','F8','G2','H1','H5','H6'];

export default function SeatSelection() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { selectedSeats, toggleSeat, selectedEvent, ticketType, quantity } = useBooking();

  const handleContinue = () => navigate('/checkout');

  return (
    <div className="seat-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft size={20} /> Back to Event</button>

        <div className="seat-layout">
          <div className="seat-main">
            <h1 className="seat-title">Select Your Seats</h1>
            <p className="seat-subtitle">{selectedEvent?.title || 'Event'}</p>

            <div className="stage-area">
              <div className="stage">STAGE</div>
            </div>

            <div className="seat-grid">
              {ROWS.map(row => (
                <div key={row} className="seat-row">
                  <span className="row-label">{row}</span>
                  {COLS.map(col => {
                    const seatId = `${row}${col}`;
                    const isReserved = RESERVED.includes(seatId);
                    const isSelected = selectedSeats.includes(seatId);
                    return (
                      <button key={seatId} className={`seat ${isReserved ? 'seat-reserved' : isSelected ? 'seat-selected' : 'seat-available'}`}
                        disabled={isReserved} onClick={() => toggleSeat(seatId)}
                        aria-label={`Seat ${seatId} ${isReserved ? 'reserved' : isSelected ? 'selected' : 'available'}`}>
                        {col}
                      </button>
                    );
                  })}
                  <span className="row-label">{row}</span>
                </div>
              ))}
            </div>

            <div className="seat-legend">
              <div className="legend-item"><span className="legend-dot available" /> Available</div>
              <div className="legend-item"><span className="legend-dot selected" /> Selected</div>
              <div className="legend-item"><span className="legend-dot reserved" /> Reserved</div>
            </div>
          </div>

          <aside className="seat-sidebar">
            <div className="seat-summary">
              <h3>Booking Summary</h3>
              <div className="summary-row"><span>Ticket Type</span><span>{ticketType?.name || '—'}</span></div>
              <div className="summary-row"><span>Selected Seats</span><span>{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</span></div>
              <div className="summary-row"><span>Price per seat</span><span>{formatCurrency(ticketType?.price || 0)}</span></div>
              <div className="summary-row summary-total"><span>Total</span><span>{formatCurrency((ticketType?.price || 0) * selectedSeats.length)}</span></div>
              <Button fullWidth size="lg" onClick={handleContinue} disabled={selectedSeats.length === 0}>
                Continue to Checkout
              </Button>
              {selectedSeats.length === 0 && (
                <p className="seat-hint"><Info size={14} /> Select at least one seat to continue</p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
