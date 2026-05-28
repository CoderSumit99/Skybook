import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CITIES = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Dubai', 'Singapore', 'London', 'New York'];

export default function Home() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ from: '', to: '', date: new Date().toISOString().split('T')[0] });
  const [tripType, setTripType] = useState('one-way');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(form);
    navigate(`/search?${params}`);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      {/* Hero */}
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #020820 0%, #0a1a4a 40%, #0d2560 70%, #1a3a7a 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: 80,
      }}>
        {/* Background stars */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          {[...Array(60)].map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() * 2.5 + 0.5,
              height: Math.random() * 2.5 + 0.5,
              borderRadius: '50%',
              background: 'white',
              opacity: Math.random() * 0.7 + 0.1,
              animation: `pulse ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }} />
          ))}
        </div>

        {/* Glows */}
        <div style={{ position: 'absolute', top: -100, left: '20%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,87,255,.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 0, right: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,.2) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 40, paddingBottom: 80 }}>
          {/* Heading */}
          <div style={{ textAlign: 'center', marginBottom: 56, animation: 'fadeUp .8s ease forwards' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.15)', borderRadius: 100, padding: '6px 16px', marginBottom: 24 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--emerald)', animation: 'pulse 2s infinite' }} />
              <span style={{ color: 'rgba(255,255,255,.8)', fontSize: 13, fontWeight: 500, letterSpacing: .5 }}>Live Flight Tracking Available</span>
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(40px, 7vw, 80px)',
              fontWeight: 800,
              color: 'white',
              lineHeight: 1.05,
              letterSpacing: -2,
              marginBottom: 20,
            }}>
              Your Journey<br />
              <span style={{ background: 'linear-gradient(135deg, #4d9fff, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Starts Here</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,.55)', fontSize: 18, maxWidth: 500, margin: '0 auto' }}>
              Search flights, track in real-time, and book your perfect seat — all in one place.
            </p>
          </div>

          {/* Search Box */}
          <div style={{
            background: 'rgba(255,255,255,.97)',
            borderRadius: 24,
            padding: 32,
            maxWidth: 820,
            margin: '0 auto',
            boxShadow: '0 40px 80px rgba(0,0,0,.4)',
            animation: 'fadeUp .8s ease .2s both',
          }}>
            {/* Trip type tabs */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 28, background: 'var(--surface)', borderRadius: 12, padding: 4, width: 'fit-content' }}>
              {['one-way', 'round-trip'].map(type => (
                <button key={type} onClick={() => setTripType(type)} style={{
                  padding: '8px 18px',
                  borderRadius: 9,
                  border: 'none',
                  fontSize: 13,
                  fontWeight: 600,
                  background: tripType === type ? 'white' : 'transparent',
                  color: tripType === type ? 'var(--sky)' : 'var(--muted)',
                  boxShadow: tripType === type ? 'var(--shadow-sm)' : 'none',
                  transition: 'all .2s',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                }}>
                  {type === 'one-way' ? '✈ One Way' : '↔ Round Trip'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearch}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 12 }}>
                {/* From */}
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--muted)', letterSpacing: .8, textTransform: 'uppercase', marginBottom: 8 }}>From</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>🛫</span>
                    <select value={form.from} onChange={e => setForm({ ...form, from: e.target.value })} className="input-base" style={{ paddingLeft: 42, appearance: 'none' }} required>
                      <option value="">Select city</option>
                      {CITIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                {/* Swap button */}

                {/* To */}
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--muted)', letterSpacing: .8, textTransform: 'uppercase', marginBottom: 8 }}>To</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>🛬</span>
                    <select value={form.to} onChange={e => setForm({ ...form, to: e.target.value })} className="input-base" style={{ paddingLeft: 42, appearance: 'none' }} required>
                      <option value="">Select city</option>
                      {CITIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--muted)', letterSpacing: .8, textTransform: 'uppercase', marginBottom: 8 }}>Date</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>📅</span>
                    <input type="date" value={form.date} min={today} onChange={e => setForm({ ...form, date: e.target.value })} className="input-base" style={{ paddingLeft: 42 }} required />
                  </div>
                </div>

                {/* Search button */}
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <button type="submit" className="btn btn-primary" style={{ height: 50, paddingLeft: 28, paddingRight: 28, borderRadius: 14, fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap' }}>
                    Search Flights
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 56, animation: 'fadeUp .8s ease .4s both' }}>
            {[['24+', 'Destinations'], ['100%', 'Digital Booking'], ['Live', 'Flight Tracking']].map(([num, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'white', letterSpacing: -1 }}>{num}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,.45)', marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Routes */}
      <div style={{ background: 'var(--white)', padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1, marginBottom: 12 }}>Popular Routes</h2>
            <p style={{ color: 'var(--muted)', fontSize: 16 }}>Top destinations travelers are booking right now</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {[
              { from: 'Delhi', to: 'Mumbai', price: '₹3,299', emoji: '🌆', color: '#fff0e6', accent: '#ff6b35' },
              { from: 'Mumbai', to: 'Bangalore', price: '₹2,799', emoji: '🌿', color: '#e6f7f0', accent: '#10b981' },
              { from: 'Delhi', to: 'Singapore', price: '₹14,999', emoji: '🦁', color: '#e6eeff', accent: '#0057ff' },
              { from: 'Bangalore', to: 'London', price: '₹38,500', emoji: '🎡', color: '#f0e6ff', accent: '#7c3aed' },
            ].map(route => (
              <button key={route.from + route.to}
                onClick={() => navigate(`/search?from=${route.from}&to=${route.to}&date=${today}`)}
                style={{
                  background: route.color,
                  border: 'none',
                  borderRadius: 18,
                  padding: 24,
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all .2s',
                  fontFamily: 'var(--font-body)',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              >
                <div style={{ fontSize: 32, marginBottom: 16 }}>{route.emoji}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--ink)' }}>{route.from}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill={route.accent}><path d="M4 11v2h12l-5.5 5.5 1.42 1.42L19.84 12l-7.92-7.92L10.5 5.5 16 11H4z"/></svg>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--ink)' }}>{route.to}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>From <strong style={{ color: route.accent, fontSize: 16 }}>{route.price}</strong></div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{ background: 'var(--surface)', padding: '80px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32 }}>
            {[
              { icon: '📡', title: 'Live Tracking', desc: 'Real-time flight status, gate info, and live departure boards.' },
              { icon: '💺', title: 'Seat Selection', desc: 'Interactive seat map with window, aisle, and class preferences.' },
              { icon: '⚡', title: 'Instant Booking', desc: 'Confirm your booking in seconds with your SkyBook account.' },
              { icon: '📋', title: 'Manage Bookings', desc: 'View, manage, and cancel all your bookings from one dashboard.' },
            ].map(f => (
              <div key={f.title} style={{ background: 'var(--white)', borderRadius: 20, padding: 28, border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{f.title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
