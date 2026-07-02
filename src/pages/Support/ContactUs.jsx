import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { useToast } from '../../context/ToastContext';

export default function ContactUs() {
  const { addToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    addToast('Message sent successfully! Our team will get back to you within 24 hours.', 'success');
    e.target.reset();
  };

  return (
    <div className="container" style={{ padding: 'var(--space-10) 0', maxWidth: '800px' }}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
        <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>Contact Us</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-lg)' }}>We would love to hear from you. Please fill out the form below.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)' }}>
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginBottom: 'var(--space-8)' }}>
            <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
              <div style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Mail size={20} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '4px' }}>Email Us</h4>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>support@eventadda.com</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
              <div style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Phone size={20} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '4px' }}>Call Us</h4>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>+91 1800 123 4567</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
              <div style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <MapPin size={20} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '4px' }}>Visit Us</h4>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>123, Tech Park, Andheri East<br/>Mumbai, Maharashtra 400069</p>
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: 'var(--color-card)', padding: 'var(--space-6)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <Input label="Full Name" required placeholder="John Doe" />
            <Input label="Email Address" type="email" required placeholder="john@example.com" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500 }}>Message</label>
              <textarea 
                required 
                style={{ width: '100%', minHeight: '120px', padding: '10px 14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-bg)', color: 'var(--color-text-primary)', fontSize: 'var(--font-size-sm)', resize: 'vertical' }}
                placeholder="How can we help?"
              />
            </div>
            <Button type="submit" icon={Send} style={{ marginTop: 'var(--space-2)' }}>Send Message</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
