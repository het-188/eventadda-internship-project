import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      addToast('Please fill in all fields', 'error');
      return;
    }
    setLoading(true);
    try {
      // Simulate API call using login from context
      login(formData.email, formData.password);
      setTimeout(() => {
        addToast('Welcome back!', 'success');
        navigate('/dashboard');
      }, 600);
    } catch (err) {
      setLoading(false);
      addToast('Invalid credentials', 'error');
    }
  };

  return (
    <div className="auth-card">
      <h1 className="auth-title">Welcome Back</h1>
      <p className="auth-subtitle">Log in to your EventAdda account</p>
      
      <form className="auth-form" onSubmit={handleSubmit}>
        <Input 
          label="Email" type="email" placeholder="you@example.com" icon={Mail}
          value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
        />
        <div>
          <Input 
            label="Password" type="password" placeholder="••••••••" icon={Lock}
            value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
          />
          <div style={{ textAlign: 'right', marginTop: '4px' }}>
            <Link to="/forgot-password" style={{ fontSize: '13px', color: 'var(--color-primary)' }}>Forgot password?</Link>
          </div>
        </div>
        <Button type="submit" fullWidth size="lg" loading={loading} style={{ marginTop: '8px' }}>Log In</Button>
      </form>
      
      <div className="auth-divider">or continue with</div>
      
      <div style={{ display: 'flex', gap: '12px' }}>
        <Button variant="outline" fullWidth>Google</Button>
        <Button variant="outline" fullWidth>Apple</Button>
      </div>
      
      <div className="auth-footer">
        Don't have an account? <Link to="/register">Sign up</Link>
      </div>
    </div>
  );
}
