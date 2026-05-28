import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function MyBookings() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    axios.get('/api/bookings/my').then(({ data }) => {
      setBookings(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setCancelling(bookingId);
    try {
      await axios.delete(`/api/bookings/${bookingId}`);
      setBookings(prev => prev.filter(b => b._id !== bookingId));
    } catch (err) {
      alert(err.response?.data?.message || 'Could not cancel booking');
    } finally {
      setCancelling(null);
    }
  };

  const classColor = (cls) => {
    if (cls === 'first') return { accent: '#7c3aed', bg: '#f5f0ff' };
    if (cls === 'business') return { accent: '#0057ff', bg: '#eff6ff' };
    return { accent: '#10b981', bg: '#f0fdf4' };
  };

  const upcoming = bookings.filter(b => b.status !== 'Cancelled');
  const past = bookings.filter(b => b.status === 'Cancelled');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface)', paddingTop: 88 }}>
      {/* Header */}
      <div style={{ background: 'var(--white)', borderBottom: '1px solid var(--border)', padding: '28px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 800, letterSpacing: -1, marginBottom: 6 }}>
                My Bookings
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: 15 }}>
                Manage all your flight bookings, {user?.name?.split(' ')[0]}
              </p>
            </div>
            <button onClick={() => navigate('/')} className="btn btn-primary" style={{ fontSize: 14 }}>
              + Book New Flight
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 80 }}>
            <div className="spinner" />
          </div>
        ) : bookings.length === 0 ? (
          <div style={{ textAlign: 'center', paddingTop: 80 }}>
            <div style={{ fontSize: 72, marginBottom: 20 }}>🎫</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, marginBottom: 12 }}>No bookings yet</h2>
            <p style={{ color: 'var(--muted)', marginBottom: 28 }}>Book your first flight and it'll appear here</p>
            <button onClick={() => navigate('/')} className="btn btn-primary">Search Flights</button>
          </div>
        ) : (
          <>
            {/* Stats bar */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap' }}>
              {[
                { label: 'Total Bookings', value: bookings.length, icon: '🎫' },
                { label: 'Active', value: upcoming.length, icon: '✈️' },
                { label: 'Cancelled', value: past.length, icon: '❌' },
                { label: 'Total Spent', value: `₹${upcoming.reduce((s, b) => s + b.price, 0).toLocaleString()}`, icon: '💰' },
              ].map(stat => (
                <div key={stat.label} style={{ flex: 1, minWidth: 150, background: 'var(--white)', borderRadius: 16, padding: '20px', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{stat.icon}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{stat.value}</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)' }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Active bookings */}
            {upcoming.length > 0 && (
              <>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Active Bookings</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
                  {upcoming.map((booking, i) => {
                    const clr = classColor(booking.seatClass);
                    return (
                      <div key={booking._id} style={{
                        background: 'var(--white)',
                        borderRadius: 20,
                        border: '1px solid var(--border)',
                        overflow: 'hidden',
                        animation: `fadeUp .4s ease ${i * 0.08}s both`,
                      }}>
                        {/* Ticket header */}
                        <div style={{ background: 'var(--ink)', padding: '16px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>✈️</div>
                            <div>
                              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'white', fontSize: 15 }}>{booking.airline}</div>
                              <div style={{ color: 'rgba(255,255,255,.4)', fontSize: 12 }}>{booking.flightNumber}</div>
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ color: 'rgba(255,255,255,.4)', fontSize: 11, letterSpacing: .5, marginBottom: 2 }}>BOOKING REF</div>
                            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'white', letterSpacing: 1 }}>{booking.bookingRef}</div>
                          </div>
                        </div>

                        {/* Ticket body */}
                        <div style={{ padding: '24px 28px' }}>
                          {/* Route */}
                          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
                            <div>
                              <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, letterSpacing: -2 }}>{booking.fromCode}</div>
                              <div style={{ color: 'var(--muted)', fontSize: 13 }}>{booking.from}</div>
                              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginTop: 4 }}>{booking.departure}</div>
                            </div>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 24px' }}>
                              <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8 }}>
                                <div style={{ flex: 1, height: 1.5, background: 'var(--border)', backgroundImage: 'repeating-linear-gradient(90deg, var(--border), var(--border) 6px, transparent 6px, transparent 12px)' }} />
                                <span style={{ fontSize: 22 }}>✈️</span>
                                <div style={{ flex: 1, height: 1.5, background: 'var(--border)', backgroundImage: 'repeating-linear-gradient(90deg, var(--border), var(--border) 6px, transparent 6px, transparent 12px)' }} />
                              </div>
                              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>{booking.date}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, letterSpacing: -2 }}>{booking.toCode}</div>
                              <div style={{ color: 'var(--muted)', fontSize: 13 }}>{booking.to}</div>
                              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginTop: 4 }}>{booking.arrival}</div>
                            </div>
                          </div>

                          {/* Details row */}
                          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                              <div style={{ background: clr.bg, borderRadius: 12, padding: '10px 16px' }}>
                                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, color: clr.accent, marginBottom: 3 }}>Seat</div>
                                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: clr.accent }}>{booking.seatNumber}</div>
                                <div style={{ fontSize: 11, color: clr.accent, opacity: .7, textTransform: 'capitalize' }}>{booking.seatClass}</div>
                              </div>
                              <div style={{ background: 'var(--surface)', borderRadius: 12, padding: '10px 16px' }}>
                                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, color: 'var(--muted)', marginBottom: 3 }}>Passenger</div>
                                <div style={{ fontWeight: 600, fontSize: 15 }}>{booking.passengerName}</div>
                                <div style={{ fontSize: 12, color: 'var(--muted)' }}>{booking.passengerEmail}</div>
                              </div>
                              <div style={{ background: 'var(--surface)', borderRadius: 12, padding: '10px 16px' }}>
                                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, color: 'var(--muted)', marginBottom: 3 }}>Total Paid</div>
                                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: 'var(--sky)' }}>₹{booking.price.toLocaleString()}</div>
                              </div>
                            </div>

                            <button
                              onClick={() => handleCancel(booking._id)}
                              disabled={cancelling === booking._id}
                              className="btn btn-danger"
                              style={{ padding: '10px 20px', fontSize: 13, borderRadius: 12 }}
                            >
                              {cancelling === booking._id ? 'Cancelling...' : '✕ Cancel Booking'}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* Cancelled */}
            {past.length > 0 && (
              <>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 16, color: 'var(--muted)' }}>Cancelled</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {past.map(booking => (
                    <div key={booking._id} style={{ background: 'var(--white)', borderRadius: 16, padding: '20px 24px', border: '1px solid var(--border)', opacity: .6 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                          <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>{booking.fromCode} → {booking.toCode}</span>
                          <span style={{ fontSize: 14, color: 'var(--muted)' }}>{booking.date} · {booking.seatNumber}</span>
                        </div>
                        <span style={{ fontSize: 13, color: 'var(--coral)', fontWeight: 600 }}>Cancelled</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
