import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';

export default function ForgotPassword() {
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      addToast('Reset link sent', 'success');
    }, 1000);
  };

  return (
    <div className="auth-card">
      <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '14px', color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '24px' }}>
        <ArrowLeft size={16} /> Back to login
      </Link>
      
      {!submitted ? (
        <>
          <h1 className="auth-title">Reset Password</h1>
          <p className="auth-subtitle">Enter your email and we'll send you a link to reset your password.</p>
          
          <form className="auth-form" onSubmit={handleSubmit}>
            <Input label="Email Address" type="email" required placeholder="you@example.com" icon={Mail}
              value={email} onChange={e => setEmail(e.target.value)} />
            <Button type="submit" fullWidth size="lg" loading={loading} style={{ marginTop: '8px' }}>Send Reset Link</Button>
          </form>
        </>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 64, height: 64, background: 'var(--color-success-light)', color: 'var(--color-success)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <Mail size={32} />
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>Check your email</h2>
          <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '24px', lineHeight: 1.5 }}>
            We've sent a password reset link to <br/><strong>{email}</strong>
          </p>
          <Button fullWidth variant="outline" onClick={() => setSubmitted(false)}>Try another email</Button>
        </div>
      )}
    </div>
  );
}
