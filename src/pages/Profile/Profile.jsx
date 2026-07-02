import { useState } from 'react';
import { LogOut, User, Bell, Shield, MapPin, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import Avatar from '../../components/Avatar/Avatar';
import Tabs from '../../components/Tabs/Tabs';
import './Profile.css';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    name: user?.name || '', email: user?.email || '', phone: user?.phone || '', city: user?.city || ''
  });
  const [saving, setSaving] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      updateProfile(formData);
      setSaving(false);
      addToast('Profile updated successfully', 'success');
    }, 1000);
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info', content: (
      <form className="profile-form" onSubmit={handleSave}>
        <div className="form-group-row">
          <Input label="Full Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} icon={User} />
          <Input label="Email Address" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} icon={User} disabled />
        </div>
        <div className="form-group-row">
          <Input label="Phone Number" type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
          <Input label="City" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} icon={MapPin} />
        </div>
        <div className="form-actions">
          <Button type="submit" loading={saving}>Save Changes</Button>
        </div>
      </form>
    )},
    { id: 'notifications', label: 'Notifications', content: (
      <div className="settings-list">
        <label className="setting-item">
          <div className="setting-info">
            <span className="setting-name">Email Notifications</span>
            <span className="setting-desc">Receive updates about your bookings and upcoming events.</span>
          </div>
          <input type="checkbox" className="toggle" defaultChecked />
        </label>
        <label className="setting-item">
          <div className="setting-info">
            <span className="setting-name">SMS Alerts</span>
            <span className="setting-desc">Get SMS reminders on the day of the event.</span>
          </div>
          <input type="checkbox" className="toggle" />
        </label>
        <label className="setting-item">
          <div className="setting-info">
            <span className="setting-name">Promotions</span>
            <span className="setting-desc">Receive exclusive offers and promo codes.</span>
          </div>
          <input type="checkbox" className="toggle" defaultChecked />
        </label>
      </div>
    )},
    { id: 'security', label: 'Security', content: (
      <div className="security-section">
        <form className="profile-form" style={{marginBottom: 32}}>
          <h4>Change Password</h4>
          <Input label="Current Password" type="password" />
          <div className="form-group-row">
            <Input label="New Password" type="password" />
            <Input label="Confirm New Password" type="password" />
          </div>
          <Button type="button">Update Password</Button>
        </form>
        <div className="danger-zone">
          <h4>Danger Zone</h4>
          <p>Once you delete your account, there is no going back. Please be certain.</p>
          <Button variant="danger" icon={Trash2}>Delete Account</Button>
        </div>
      </div>
    )}
  ];

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-layout">
          {/* Sidebar */}
          <aside className="profile-sidebar">
            <div className="profile-card">
              <div className="profile-avatar-wrapper">
                <Avatar name={user?.name} size="xl" />
                <button className="avatar-edit">Edit</button>
              </div>
              <h2 className="profile-name">{user?.name}</h2>
              <p className="profile-email">{user?.email}</p>
              <div className="profile-joined">Member since {new Date(user?.joinDate).getFullYear()}</div>
            </div>
            <div className="profile-nav">
              <Button variant="ghost" fullWidth icon={LogOut} onClick={logout} className="logout-btn">Log out</Button>
            </div>
          </aside>
          
          {/* Main Content */}
          <main className="profile-main">
            <h1 className="profile-title">Account Settings</h1>
            <Tabs tabs={tabs} defaultTab="personal" />
          </main>
        </div>
      </div>
    </div>
  );
}
