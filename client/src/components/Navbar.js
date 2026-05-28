import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); setMenuOpen(false); };
  const isHome = location.pathname === '/';

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: '0 24px',
      background: scrolled || !isHome ? 'rgba(255,255,255,0.95)' : 'transparent',
      backdropFilter: scrolled || !isHome ? 'blur(20px)' : 'none',
      borderBottom: scrolled || !isHome ? '1px solid rgba(226,226,234,0.8)' : 'none',
      transition: 'all .3s ease',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', height: 68, gap: 32 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, background: 'var(--sky)', borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,87,255,.35)',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: isHome && !scrolled ? 'white' : 'var(--ink)', letterSpacing: -.5 }}>
            Sky<span style={{ color: 'var(--sky)' }}>Book</span>
          </span>
        </Link>

        {/* Links */}
        <div style={{ display: 'flex', gap: 4, flex: 1 }}>
          {[
            { to: '/', label: 'Home' },
            { to: '/tracking', label: 'Live Tracking' },
            { to: '/bookings', label: 'My Bookings' },
          ].map(({ to, label }) => (
            <Link key={to} to={to} style={{
              padding: '8px 14px', borderRadius: 10,
              fontSize: 14, fontWeight: 500,
              color: location.pathname === to ? 'var(--sky)' : (isHome && !scrolled ? 'rgba(255,255,255,.85)' : 'var(--mid)'),
              background: location.pathname === to ? 'var(--sky-light)' : 'transparent',
              transition: 'all .2s',
            }}>
              {label}
            </Link>
          ))}
        </div>

        {/* Auth */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {user ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--sky), var(--violet))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 700, fontSize: 13,
                  fontFamily: 'var(--font-display)',
                }}>
                  {user.name[0].toUpperCase()}
                </div>
                <span style={{ fontSize: 14, fontWeight: 500, color: isHome && !scrolled ? 'white' : 'var(--ink)' }}>
                  {user.name.split(' ')[0]}
                </span>
              </div>
              <button onClick={handleLogout} className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: 13 }}>
                Sign Out
              </button>
            </>
          ) : (
            <Link to="/auth" className="btn btn-primary" style={{ padding: '9px 20px', fontSize: 14 }}>
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
