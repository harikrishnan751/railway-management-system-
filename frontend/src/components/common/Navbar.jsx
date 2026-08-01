import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import NotificationBell from './NotificationBell';
import { ShieldAlert, User, LogOut, PhoneCall, Moon, Sun, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar-header" style={{
      background: 'var(--primary-navy)',
      color: 'white',
      padding: '0 24px',
      height: '70px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
    }}>
      {/* Brand & Emblem */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white' }}>
          <div style={{
            background: 'linear-gradient(135deg, #E63946, #D4AF37)',
            padding: '10px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <ShieldAlert size={26} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '20px', letterSpacing: '0.5px' }}>
              RailSafe <span style={{ color: '#D4AF37' }}>AI</span>
            </div>
            <div style={{ fontSize: '11px', color: '#8DA9C4', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Indian Railways Safety Portal
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link to="/sos" className="btn btn-danger sos-pulse-btn" style={{ padding: '8px 16px', borderRadius: '20px', fontWeight: 700 }}>
          <PhoneCall size={16} /> EMERGENCY SOS
        </Link>

        {user && (
          <Link to={`/dashboard/${user.role}`} style={{ color: '#E2E8F0', fontWeight: 600, fontSize: '14px' }}>
            Dashboard
          </Link>
        )}

        <Link to="/about" style={{ color: '#94A3B8', fontSize: '14px' }}>About</Link>
        <Link to="/contact" style={{ color: '#94A3B8', fontSize: '14px' }}>Contact</Link>

        {/* Theme Toggle */}
        <button onClick={toggleTheme} style={{ background: 'transparent', border: 'none', color: '#8DA9C4', cursor: 'pointer', display: 'flex' }}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} color="#D4AF37" />}
        </button>

        {/* Notifications */}
        <NotificationBell />

        {/* Profile / Auth Button */}
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'white' }}>
              <img src={user.avatar} alt={user.name} style={{ width: 36, height: 36, borderRadius: '50%', border: '2px solid #D4AF37' }} />
              <div style={{ display: 'none', md: 'block' }}>
                <div style={{ fontSize: '13px', fontWeight: 600 }}>{user.name}</div>
                <div style={{ fontSize: '10px', color: '#8DA9C4', textTransform: 'uppercase' }}>{user.role}</div>
              </div>
            </Link>
            <button onClick={handleLogout} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '8px', borderRadius: '8px', cursor: 'pointer' }} title="Logout">
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/login" className="btn btn-outline" style={{ color: 'white', borderColor: '#8DA9C4' }}>Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
