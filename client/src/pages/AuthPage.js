import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form.name, form.email, form.password);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(140deg, #020820 0%, #0a1a4a 50%, #1a0a30 100%)',
      padding: '88px 24px 40px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background stars */}
      {[...Array(40)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${(i * 7.3) % 100}%`,
          top: `${(i * 13.7) % 100}%`,
          width: (i % 3) + 1,
          height: (i % 3) + 1,
          borderRadius: '50%',
          background: 'white',
          opacity: 0.1 + (i % 4) * 0.05,
        }} />
      ))}

      {/* Glows */}
      <div style={{ position: 'absolute', top: '20%', left: '15%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,87,255,.2) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,.2) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32, animation: 'fadeUp .6s ease' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <div style={{ width: 44, height: 44, background: 'var(--sky)', borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,87,255,.4)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
              </svg>
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, color: 'white', letterSpacing: -.5 }}>
              Sky<span style={{ color: '#4d9fff' }}>Book</span>
            </span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'white', marginBottom: 8, letterSpacing: -.5 }}>
            {mode === 'login' ? 'Welcome back' : 'Create account'}
          </h1>
          <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 15 }}>
            {mode === 'login' ? 'Sign in to manage your bookings' : 'Join SkyBook to start booking flights'}
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(255,255,255,.97)',
          borderRadius: 24,
          padding: 36,
          boxShadow: '0 32px 80px rgba(0,0,0,.5)',
          animation: 'fadeUp .6s ease .1s both',
        }}>
          {/* Mode toggle */}
          <div style={{ display: 'flex', background: 'var(--surface)', borderRadius: 14, padding: 4, marginBottom: 28 }}>
            {[['login', 'Sign In'], ['register', 'Register']].map(([m, label]) => (
              <button key={m} onClick={() => { setMode(m); setError(''); }} style={{
                flex: 1,
                padding: '11px',
                borderRadius: 11,
                border: 'none',
                background: mode === m ? 'white' : 'transparent',
                color: mode === m ? 'var(--sky)' : 'var(--muted)',
                fontWeight: 700,
                fontSize: 14,
                cursor: 'pointer',
                boxShadow: mode === m ? 'var(--shadow-sm)' : 'none',
                transition: 'all .2s',
                fontFamily: 'var(--font-body)',
              }}>
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div style={{ marginBottom: 18, animation: 'fadeUp .3s ease' }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--mid)', marginBottom: 8 }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 17, opacity: .5 }}>👤</span>
                  <input className="input-base" style={{ paddingLeft: 44 }} placeholder="Your full name" value={form.name} onChange={update('name')} required={mode === 'register'} />
                </div>
              </div>
            )}

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--mid)', marginBottom: 8 }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 17, opacity: .5 }}>📧</span>
                <input className="input-base" type="email" style={{ paddingLeft: 44 }} placeholder="you@email.com" value={form.email} onChange={update('email')} required />
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--mid)', marginBottom: 8 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 17, opacity: .5 }}>🔒</span>
                <input className="input-base" type="password" style={{ paddingLeft: 44 }} placeholder={mode === 'register' ? 'Min 6 characters' : 'Your password'} value={form.password} onChange={update('password')} required minLength={mode === 'register' ? 6 : 1} />
              </div>
            </div>

            {error && (
              <div style={{ background: '#fee2e2', border: '1px solid #fecaca', borderRadius: 10, padding: '12px 16px', marginBottom: 20, color: '#dc2626', fontSize: 14, animation: 'fadeIn .3s ease' }}>
                ⚠️ {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn btn-primary"
              style={{ width: '100%', padding: '14px', fontSize: 16, fontWeight: 700, borderRadius: 14, opacity: loading ? .75 : 1, transition: 'all .2s' }}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <span style={{ width: 18, height: 18, border: '2.5px solid rgba(255,255,255,.4)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin .7s linear infinite' }} />
                  {mode === 'login' ? 'Signing in...' : 'Creating account...'}
                </span>
              ) : (
                mode === 'login' ? '→ Sign In' : '→ Create Account'
              )}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '24px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>or</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          <button onClick={() => navigate('/')} className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', fontSize: 14 }}>
            Continue as Guest (Browse only)
          </button>

          <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted)', marginTop: 20, lineHeight: 1.7 }}>
            By continuing, you agree to SkyBook's Terms of Service and Privacy Policy.
          </p>
        </div>

        {/* Decorative flight info */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: 24, animation: 'fadeUp .6s ease .3s both' }}>
          {['🔒 Secure Booking', '✈️ 24+ Routes', '📱 Instant Confirm'].map(item => (
            <span key={item} style={{ fontSize: 12, color: 'rgba(255,255,255,.3)', fontWeight: 500 }}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
