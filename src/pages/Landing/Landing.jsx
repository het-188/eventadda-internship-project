import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Star, Shield, Zap, HeadphonesIcon, ChevronRight, Calendar, MapPin, Clock, Sparkles, Music, Trophy, Laptop, Briefcase, Smile, PenTool, GraduationCap, Tent } from 'lucide-react';
import { api } from '../../services/api';
import EventCard from '../../components/EventCard/EventCard';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import { EventCardSkeleton } from '../../components/Loader/Loader';
import { CATEGORIES } from '../../constants';
import { formatShortDate } from '../../utils';
import './Landing.css';

export default function Landing() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [testimonials, setTestimonials] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([api.getFeaturedEvents(), api.getTestimonials()]).then(([events, test]) => {
      setFeatured(events);
      setTestimonials(test);
      setLoading(false);
    });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/events?search=${encodeURIComponent(searchQuery)}`);
  };

  const topCategories = CATEGORIES.slice(0, 8);

  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-badge"><Sparkles size={14} color="var(--color-primary)" /> Over 10,000 events hosted</div>
          <h1 className="hero-title">Discover amazing events<br />happening near you</h1>
          <p className="hero-subtitle">Find concerts, conferences, workshops, and more. Book your tickets in seconds.</p>
          <form className="hero-search" onSubmit={handleSearch}>
            <Search size={20} className="hero-search-icon" />
            <input type="text" placeholder="Search events, venues, or cities..." value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)} className="hero-search-input" aria-label="Search events" />
            <Button type="submit" size="md">Search</Button>
          </form>
          <div className="hero-tags">
            <span className="hero-tag-label">Popular:</span>
            {['Music', 'Tech', 'Food', 'Sports'].map(tag => (
              <Link key={tag} to={`/events?category=${tag.toLowerCase()}`} className="hero-tag">{tag}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Featured Events</h2>
              <p className="section-subtitle">Don't miss out on these popular events</p>
            </div>
            <Link to="/events" className="section-link">View all <ChevronRight size={16} /></Link>
          </div>
          <div className="events-grid">
            {loading ? Array(4).fill(0).map((_, i) => <EventCardSkeleton key={i} />) :
              featured.slice(0, 4).map(event => <EventCard key={event.id} event={event} onBookmark={() => {}} />)
            }
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Browse by Category</h2>
              <p className="section-subtitle">Find events that match your interests</p>
            </div>
            <Link to="/categories" className="section-link">All categories <ChevronRight size={16} /></Link>
          </div>
          <div className="categories-grid">
            {topCategories.map(cat => {
              const Icon = cat.id === 'music' ? Music : cat.id === 'sports' ? Trophy : cat.id === 'technology' ? Laptop : cat.id === 'business' ? Briefcase : cat.id === 'comedy' ? Smile : cat.id === 'workshop' ? PenTool : cat.id === 'education' ? GraduationCap : Tent;
              return (
                <Link key={cat.id} to={`/events?category=${cat.id}`} className="category-card">
                  <div className="category-icon" style={{ background: cat.color + '15', color: cat.color }}>
                    <Icon size={24} />
                  </div>
                  <span className="category-name">{cat.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Upcoming Events</h2>
              <p className="section-subtitle">Events happening soon near you</p>
            </div>
            <Link to="/events?sort=date-asc" className="section-link">See all <ChevronRight size={16} /></Link>
          </div>
          <div className="events-grid">
            {loading ? Array(4).fill(0).map((_, i) => <EventCardSkeleton key={i} />) :
              featured.slice(0, 8).map(event => <EventCard key={event.id} event={event} onBookmark={() => {}} />)
            }
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <div>
              <h2 className="section-title">Why Choose EventHub</h2>
              <p className="section-subtitle">Everything you need for a seamless event experience</p>
            </div>
          </div>
          <div className="features-grid">
            {[
              { icon: Zap, title: 'Instant Booking', desc: 'Book tickets in seconds with our streamlined checkout process. No waiting, no hassle.' },
              { icon: Shield, title: 'Secure Payments', desc: 'Your transactions are protected with industry-standard encryption and fraud prevention.' },
              { icon: Star, title: 'Best Prices', desc: 'We guarantee competitive pricing with no hidden fees. What you see is what you pay.' },
              { icon: HeadphonesIcon, title: '24/7 Support', desc: 'Our dedicated support team is available around the clock to help with any issues.' },
            ].map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon"><f.icon size={24} /></div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <div>
              <h2 className="section-title">What Our Users Say</h2>
              <p className="section-subtitle">Trusted by thousands of event-goers</p>
            </div>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-stars">
                  {Array(t.rating).fill(0).map((_, j) => <Star key={j} size={14} fill="#F59E0B" stroke="#F59E0B" />)}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.name[0]}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section section-alt">
        <div className="container">
          <div className="newsletter">
            <h2 className="newsletter-title">Stay in the loop</h2>
            <p className="newsletter-desc">Get notified about new events, exclusive offers, and early-bird discounts.</p>
            <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" className="newsletter-input" aria-label="Email address" />
              <Button type="submit">Subscribe</Button>
            </form>
            <p className="newsletter-note">No spam, unsubscribe anytime.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
