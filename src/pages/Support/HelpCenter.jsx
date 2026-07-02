import { Search, Book, MessageCircle, FileText, ChevronRight } from 'lucide-react';
import Button from '../../components/Button/Button';
import './HelpCenter.css';

export default function HelpCenter() {
  const faqs = [
    { q: "How do I book a ticket?", a: "To book a ticket, navigate to an event you like, click 'Select Seats' (if applicable) or 'Book Now', choose your ticket type and quantity, and proceed to checkout." },
    { q: "Can I cancel or refund my booking?", a: "Yes, free cancellation is generally available up to 24 hours before the event starts. Refunds will be processed to your original payment method within 5-7 business days." },
    { q: "How do I use a promo code?", a: "During the checkout process, there is a field labeled 'Promo code' in the order summary section. Enter your code there and click 'Apply'." },
    { q: "Where can I find my tickets?", a: "Once booked, you can find all your tickets in the 'My Bookings' section of your Dashboard. You can download the PDF or view the QR code there." },
    { q: "I haven't received my confirmation email.", a: "Please check your spam/junk folder. If it's still missing, log into your EventAdda account and go to 'My Bookings' to verify the status." }
  ];

  return (
    <div className="support-page">
      <div className="support-hero">
        <div className="container">
          <h1>How can we help you today?</h1>
          <div className="support-search">
            <Search size={20} className="search-icon" />
            <input type="text" placeholder="Search for articles, guides, or FAQs..." />
            <Button>Search</Button>
          </div>
        </div>
      </div>
      
      <div className="container">
        <div className="support-cards">
          <div className="support-card">
            <Book size={32} className="card-icon" />
            <h3>Booking Guides</h3>
            <p>Step-by-step instructions on how to navigate seating charts, payments, and confirmations.</p>
            <a href="#">Read guides <ChevronRight size={16} /></a>
          </div>
          <div className="support-card">
            <MessageCircle size={32} className="card-icon" />
            <h3>Contact Support</h3>
            <p>Can't find the answer? Reach out to our 24/7 support team via chat or email.</p>
            <a href="/contact">Contact us <ChevronRight size={16} /></a>
          </div>
          <div className="support-card">
            <FileText size={32} className="card-icon" />
            <h3>Policies & Rules</h3>
            <p>Read about our refund, cancellation, and privacy policies in detail.</p>
            <a href="/privacy">View policies <ChevronRight size={16} /></a>
          </div>
        </div>

        <div className="support-faqs">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <h4>{faq.q}</h4>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
