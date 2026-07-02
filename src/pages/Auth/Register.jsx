import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      addToast('Please fill in all required fields', 'error');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      addToast('Passwords do not match', 'error');
      return;
    }
    setLoading(true);
    try {
      await api.register(formData);
      addToast('Registration successful!', 'success');
      login(formData.email, formData.password);
      setTimeout(() => navigate('/dashboard'), 600);
    } catch (err) {
      setLoading(false);
      addToast('Registration failed', 'error');
    }
  };

  return (
    <div className="auth-card">
      <h1 className="auth-title">Create an Account</h1>
      <p className="auth-subtitle">Join EventAdda to book and manage events</p>
      
      <form className="auth-form" onSubmit={handleSubmit}>
        <Input label="Full Name" required placeholder="John Doe" icon={User}
          value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        <Input label="Email Address" type="email" required placeholder="you@example.com" icon={Mail}
          value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
        <Input label="Phone Number" type="tel" placeholder="+1 (555) 000-0000" icon={Phone}
          value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
        <Input label="Password" type="password" required placeholder="••••••••" icon={Lock}
          value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
        <Input label="Confirm Password" type="password" required placeholder="••••••••" icon={Lock}
          value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} />
        
        <label className="terms-checkbox" style={{ marginTop: '8px' }}>
          <input type="checkbox" required />
          <span>I agree to the <a href="#">Terms</a> and <a href="#">Privacy Policy</a></span>
        </label>
        
        <Button type="submit" fullWidth size="lg" loading={loading} style={{ marginTop: '8px' }}>Create Account</Button>
      </form>
      
      <div className="auth-footer">
        Already have an account? <Link to="/login">Log in</Link>
      </div>
    </div>
  );
}
