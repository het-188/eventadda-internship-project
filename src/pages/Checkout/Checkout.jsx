import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Building2, Wallet, ChevronLeft, Tag } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import { formatCurrency } from '../../utils';
import { PAYMENT_METHODS } from '../../constants';
import { api } from '../../services/api';
import './Checkout.css';

const pmIcons = { card: CreditCard, upi: Smartphone, netbanking: Building2, wallet: Wallet };

export default function Checkout() {
  const navigate = useNavigate();
  const { selectedEvent, selectedSeats, ticketType, promoCode, setPromo, discount } = useBooking();
  const { addToast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [agreed, setAgreed] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [billing, setBilling] = useState({ name: '', email: '', phone: '' });

  const subtotal = (ticketType?.price || 0) * selectedSeats.length;
  const discountAmt = discount > 0 ? Math.round(subtotal * discount / 100 * 100) / 100 : 0;
  const tax = Math.round((subtotal - discountAmt) * 0.05 * 100) / 100;
  const total = subtotal - discountAmt + tax;

  const handlePromo = () => {
    setPromo(promoInput);
    if (promoInput === 'SAVE10') addToast('Promo code applied! 10% off', 'success');
    else if (promoInput) addToast('Invalid promo code', 'error');
  };

  const handleConfirm = async () => {
    if (!billing.name || !billing.email) { addToast('Please fill in billing details', 'error'); return; }
    if (!agreed) { addToast('Please agree to the terms', 'error'); return; }
    setProcessing(true);
    try {
      await api.createBooking({
        eventId: selectedEvent.id,
        eventTitle: selectedEvent.title,
        date: selectedEvent.date,
        seats: selectedSeats,
        ticketType: ticketType?.name || 'General',
        quantity: selectedSeats.length,
        amount: total,
      });
      setProcessing(false);
      navigate('/booking/success');
    } catch (err) {
      setProcessing(false);
      addToast(err.message || 'Booking failed. Please try again.', 'error');
    }
  };

  if (!selectedEvent) {
    return <div className="container" style={{padding:'80px 0',textAlign:'center'}}><h2>No booking in progress</h2><Button onClick={() => navigate('/events')}>Browse Events</Button></div>;
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft size={20} /> Back</button>

        <div className="checkout-header">
          <h1>Checkout</h1>
          <div className="checkout-steps">
            <span className="step done">Seats</span>
            <span className="step-line" />
            <span className="step active">Payment</span>
            <span className="step-line" />
            <span className="step">Confirmation</span>
          </div>
        </div>

        <div className="checkout-layout">
          <div className="checkout-main">
            {/* Billing */}
            <section className="checkout-section">
              <h3 className="checkout-section-title">Billing Details</h3>
              <div className="checkout-form">
                <Input label="Full Name" required value={billing.name} onChange={e => setBilling({...billing, name: e.target.value})} placeholder="John Doe" />
                <Input label="Email" type="email" required value={billing.email} onChange={e => setBilling({...billing, email: e.target.value})} placeholder="john@example.com" />
                <Input label="Phone" type="tel" value={billing.phone} onChange={e => setBilling({...billing, phone: e.target.value})} placeholder="+1 (555) 000-0000" />
              </div>
            </section>

            {/* Payment Method */}
            <section className="checkout-section">
              <h3 className="checkout-section-title">Payment Method</h3>
              <div className="payment-methods">
                {PAYMENT_METHODS.map(pm => {
                  const Icon = pmIcons[pm.id];
                  return (
                    <button key={pm.id} className={`pm-option ${paymentMethod === pm.id ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod(pm.id)}>
                      <Icon size={20} />
                      <span>{pm.name}</span>
                    </button>
                  );
                })}
              </div>
              {paymentMethod === 'card' && (
                <div className="checkout-form" style={{ marginTop: 16 }}>
                  <Input label="Card Number" placeholder="1234 5678 9012 3456" />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <Input label="Expiry" placeholder="MM/YY" />
                    <Input label="CVV" placeholder="123" />
                  </div>
                </div>
              )}
            </section>

            {/* Terms */}
            <label className="terms-checkbox">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
              <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Refund Policy</a></span>
            </label>
          </div>

          {/* Order Summary */}
          <aside className="checkout-sidebar">
            <div className="order-summary">
              <h3>Order Summary</h3>
              <div className="os-event">
                <img src={selectedEvent.image} alt={selectedEvent.title} className="os-image" />
                <div>
                  <h4 className="os-title">{selectedEvent.title}</h4>
                  <p className="os-meta">{selectedEvent.venue}, {selectedEvent.city}</p>
                </div>
              </div>
              <div className="os-details">
                <div className="os-row"><span>Ticket</span><span>{ticketType?.name}</span></div>
                <div className="os-row"><span>Seats</span><span>{selectedSeats.join(', ')}</span></div>
                <div className="os-row"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                {discountAmt > 0 && <div className="os-row os-discount"><span>Discount ({discount}%)</span><span>-{formatCurrency(discountAmt)}</span></div>}
                <div className="os-row"><span>Service fee</span><span>{formatCurrency(tax)}</span></div>
              </div>

              <div className="promo-section">
                <div className="promo-input">
                  <Tag size={16} />
                  <input type="text" placeholder="Promo code" value={promoInput} onChange={e => setPromoInput(e.target.value)} />
                  <button className="promo-apply" onClick={handlePromo}>Apply</button>
                </div>
                {discount > 0 && <span className="promo-success">SAVE10 applied!</span>}
              </div>

              <div className="os-total">
                <span>Total</span><span>{formatCurrency(total)}</span>
              </div>
              <Button fullWidth size="lg" onClick={handleConfirm} loading={processing} disabled={!agreed}>
                Confirm Booking
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
