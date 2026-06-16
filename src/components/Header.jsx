import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [theme, setTheme] = useState('light');
  const [navOpen, setNavOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.classList.toggle('dark-theme', savedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.body.classList.toggle('dark-theme', newTheme === 'dark');
    localStorage.setItem('theme', newTheme);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo-section">
          <img src={logo} alt="FlashLearn Logo" className="logo" />
          <h1 className="app-title">FlashLearn</h1>
        </Link>

        <nav className={`navbar ${navOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/all-cards" className="nav-link">All Cards</Link>
          <Link to="/location" className="nav-link">Location</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>

          {!user && (
            <>
              <button className="nav-btn" onClick={() => navigate('/login')}>Login</button>
              <button className="nav-btn register" onClick={() => navigate('/register')}>Register</button>
            </>
          )}
          {user && (
            <button className="nav-btn logout" onClick={handleLogout}>Logout</button>
          )}
        </nav>

        {/* Beautiful card-style avatar and greeting after login */}
        {user && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            marginLeft: 32,
            background: 'linear-gradient(90deg,#e3f0ff 0%,#ede7f6 100%)',
            borderRadius: 32,
            padding: '10px 28px 10px 14px',
            boxShadow: '0 6px 32px rgba(124,77,255,0.13)',
            border: '1.5px solid #e3f0ff',
            minWidth: 220,
            maxWidth: 340,
            transition: 'box-shadow 0.3s',
          }}>
            <img
              src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName || 'User'}`}
              alt="avatar"
              style={{ width: 52, height: 52, borderRadius: '50%', border: '2.5px solid #7c4dff', boxShadow: '0 8px 32px rgba(124,77,255,0.18)', objectFit: 'cover', background: '#fff', marginRight: 8 }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', minWidth: 120 }}>
              <span style={{ fontWeight: 800, color: '#7c4dff', fontSize: '1.18rem', letterSpacing: 0.7, marginBottom: 4, fontFamily: 'Inter, Arial, sans-serif' }}>Hi, {user.displayName || 'User'}!</span>
              <span style={{ fontSize: '1.02rem', color: '#333', fontWeight: 500, opacity: 0.88, fontFamily: 'Inter, Arial, sans-serif' }}>{user.email}</span>
            </div>
          </div>
        )}

        <button className="theme-switcher" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        <button className="hamburger" onClick={() => setNavOpen(!navOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
