import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function FlightDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [selectedClass, setSelectedClass] = useState(searchParams.get('class') || 'economy');
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(null);
  const [passengerName, setPassengerName] = useState(user?.name || '');
  const [passengerEmail, setPassengerEmail] = useState(user?.email || '');
  const [step, setStep] = useState(1); // 1=seat, 2=details, 3=confirm

  useEffect(() => {
    axios.get(`/api/flights/${id}`).then(({ data }) => {
      setFlight(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (user) {
      setPassengerName(user.name);
      setPassengerEmail(user.email);
    }
  }, [user]);

  const handleBook = async () => {
    if (!user) { navigate('/auth'); return; }
    setBooking(true);
    try {
      const price = flight.price[selectedSeat.class];
      const { data } = await axios.post('/api/bookings', {
        flightId: flight._id,
        seatNumber: selectedSeat.seatNumber,
        seatClass: selectedSeat.class,
        passengerName,
        passengerEmail,
        price,
      });
      setBooked(data);
      setStep(3);
      // Update local seat state
      setFlight(prev => ({
        ...prev,
        seats: prev.seats.map(s => s.seatNumber === selectedSeat.seatNumber ? { ...s, isBooked: true } : s)
      }));
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div className="spinner" />
    </div>
  );

  if (!flight) return (
    <div style={{ paddingTop: 120, textAlign: 'center' }}>
      <h2>Flight not found</h2>
    </div>
  );

  const seatsByClass = {
    first: flight.seats.filter(s => s.class === 'first'),
    business: flight.seats.filter(s => s.class === 'business'),
    economy: flight.seats.filter(s => s.class === 'economy'),
  };

  const getClassColor = (cls) => {
    if (cls === 'first') return { bg: '#f5f0ff', accent: '#7c3aed', light: '#ede9fe' };
    if (cls === 'business') return { bg: '#eff6ff', accent: '#0057ff', light: '#dbeafe' };
    return { bg: '#f0fdf4', accent: '#10b981', light: '#d1fae5' };
  };

  const statusDot = {
    'On Time': '#10b981',
    'Delayed': '#f59e0b',
    'Boarding': '#0057ff',
    'Departed': '#6b7280',
  };

  // Booking confirmation screen
  if (step === 3 && booked) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--surface)', paddingTop: 88, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: 520, width: '100%', margin: '0 24px', animation: 'fadeUp .6s ease' }}>
          {/* Success card */}
          <div style={{ background: 'var(--white)', borderRadius: 28, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
            {/* Top stripe */}
            <div style={{ background: 'linear-gradient(135deg, #0057ff, #7c3aed)', padding: '36px 40px', textAlign: 'center' }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(255,255,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 36 }}>
                ✅
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'white', marginBottom: 8 }}>Booking Confirmed!</h2>
              <div style={{ color: 'rgba(255,255,255,.7)', fontSize: 15 }}>Reference: <strong style={{ color: 'white' }}>{booked.bookingRef}</strong></div>
            </div>

            {/* Ticket body */}
            <div style={{ padding: '32px 40px' }}>
              {/* Dashed separator */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 0, margin: '-32px -40px 28px', position: 'relative' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--surface)', flexShrink: 0 }} />
                <div style={{ flex: 1, height: 2, borderTop: '2px dashed var(--border)' }} />
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--surface)', flexShrink: 0 }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 28 }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, letterSpacing: -1 }}>{flight.fromCode}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 13 }}>{flight.from}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginTop: 6 }}>{flight.departure}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>{flight.duration}</div>
                  <div style={{ fontSize: 24 }}>✈️</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>Direct</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, letterSpacing: -1 }}>{flight.toCode}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 13 }}>{flight.to}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginTop: 6 }}>{flight.arrival}</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 28 }}>
                {[
                  ['Passenger', booked.passengerName],
                  ['Seat', `${booked.seatNumber} (${booked.seatClass})`],
                  ['Date', booked.date],
                  ['Flight', flight.flightNumber],
                  ['Gate', flight.gate],
                  ['Terminal', flight.terminal],
                ].map(([label, value]) => (
                  <div key={label} style={{ background: 'var(--surface)', borderRadius: 12, padding: '12px 16px' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', letterSpacing: .6, textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{value}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 20, borderTop: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>Total Paid</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'var(--sky)' }}>₹{booked.price.toLocaleString()}</div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button onClick={() => navigate('/bookings')} className="btn btn-ghost" style={{ fontSize: 14 }}>My Bookings</button>
                  <button onClick={() => navigate('/')} className="btn btn-primary" style={{ fontSize: 14 }}>Back to Home</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface)', paddingTop: 88 }}>
      {/* Flight header */}
      <div style={{ background: 'var(--white)', borderBottom: '1px solid var(--border)', padding: '20px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <button onClick={() => navigate(-1)} style={{ width: 38, height: 38, borderRadius: 10, border: '1.5px solid var(--border)', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</button>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 2 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800 }}>{flight.from}</span>
                  <span style={{ fontSize: 20 }}>✈️</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800 }}>{flight.to}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 100, background: statusDot[flight.status] + '20', fontSize: 12, fontWeight: 600, color: statusDot[flight.status] }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: statusDot[flight.status] }} />
                    {flight.status}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>
                  {flight.flightNumber} · {flight.airline} · {flight.aircraft} · {flight.date}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 24, textAlign: 'center' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800 }}>{flight.departure}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>{flight.fromCode}</div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', paddingTop: 6 }}>─── {flight.duration} ───</div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800 }}>{flight.arrival}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>{flight.toCode}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 28, paddingBottom: 60 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 28, alignItems: 'start' }}>

          {/* Seat Map */}
          <div>
            {/* Class tabs */}
            <div style={{ background: 'var(--white)', borderRadius: 18, padding: 20, border: '1px solid var(--border)', marginBottom: 20 }}>
              <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                {['economy', 'business', 'first'].map(cls => {
                  const clr = getClassColor(cls);
                  return (
                    <button key={cls} onClick={() => { setSelectedClass(cls); setSelectedSeat(null); }}
                      style={{
                        flex: 1,
                        padding: '12px 8px',
                        borderRadius: 12,
                        border: `1.5px solid ${selectedClass === cls ? clr.accent : 'var(--border)'}`,
                        background: selectedClass === cls ? clr.bg : 'white',
                        cursor: 'pointer',
                        textAlign: 'center',
                        transition: 'all .2s',
                        fontFamily: 'var(--font-body)',
                      }}>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, color: selectedClass === cls ? clr.accent : 'var(--muted)', marginBottom: 3 }}>{cls}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17, color: selectedClass === cls ? clr.accent : 'var(--ink)' }}>₹{flight.price[cls].toLocaleString()}</div>
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div style={{ display: 'flex', gap: 20, marginBottom: 20, flexWrap: 'wrap' }}>
                {[
                  { color: '#e0f2fe', label: 'Available' },
                  { color: '#dbeafe', border: '#3b82f6', label: 'Selected' },
                  { color: '#f1f5f9', label: 'Booked' },
                  { color: '#fef9c3', label: 'Window' },
                ].map(({ color, border, label }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 18, height: 18, borderRadius: 4, background: color, border: `1.5px solid ${border || '#cbd5e1'}` }} />
                    <span style={{ fontSize: 12, color: 'var(--muted)' }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Seat grid */}
            <div style={{ background: 'var(--white)', borderRadius: 18, padding: 24, border: '1px solid var(--border)' }}>
              <div style={{ textAlign: 'center', marginBottom: 24 }}>
                <div style={{ display: 'inline-block', background: 'var(--ink)', borderRadius: '50px 50px 0 0', padding: '12px 40px', color: 'white', fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
                  ✈ Cockpit
                </div>
              </div>

              {/* Column labels */}
              <div style={{ display: 'grid', gridTemplateColumns: '32px 1fr 20px 1fr', gap: 0, marginBottom: 8 }}>
                <div />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                  {['A', 'B', 'C'].map(c => <div key={c} style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, color: 'var(--muted)' }}>{c}</div>)}
                </div>
                <div />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                  {['D', 'E', 'F'].map(c => <div key={c} style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, color: 'var(--muted)' }}>{c}</div>)}
                </div>
              </div>

              {/* Rows */}
              {(() => {
                const rows = [];
                for (let r = 1; r <= 30; r++) {
                  const rowSeats = flight.seats.filter(s => parseInt(s.seatNumber) === r);
                  const rowClass = r <= 2 ? 'first' : r <= 7 ? 'business' : 'economy';
                  if (rowClass !== selectedClass) continue;

                  const classClr = getClassColor(rowClass);
                  const half1 = rowSeats.filter(s => ['A', 'B', 'C'].includes(s.seatNumber.slice(-1)));
                  const half2 = rowSeats.filter(s => ['D', 'E', 'F'].includes(s.seatNumber.slice(-1)));

                  rows.push(
                    <div key={r} style={{ display: 'grid', gridTemplateColumns: '32px 1fr 20px 1fr', gap: 0, marginBottom: 6, alignItems: 'center' }}>
                      <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, textAlign: 'center' }}>{r}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                        {half1.map(seat => <SeatCell key={seat.seatNumber} seat={seat} selectedSeat={selectedSeat} setSelectedSeat={setSelectedSeat} classClr={classClr} />)}
                      </div>
                      <div />
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                        {half2.map(seat => <SeatCell key={seat.seatNumber} seat={seat} selectedSeat={selectedSeat} setSelectedSeat={setSelectedSeat} classClr={classClr} />)}
                      </div>
                    </div>
                  );
                }
                return rows;
              })()}
            </div>
          </div>

          {/* Booking Panel */}
          <div style={{ position: 'sticky', top: 88 }}>
            <div style={{ background: 'var(--white)', borderRadius: 22, border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              {/* Header */}
              <div style={{ background: 'var(--ink)', padding: '20px 24px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'white', marginBottom: 4 }}>
                  {step === 1 ? 'Select a Seat' : 'Passenger Details'}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[1, 2].map(s => (
                    <div key={s} style={{ height: 3, flex: 1, borderRadius: 3, background: step >= s ? 'var(--sky)' : 'rgba(255,255,255,.2)', transition: 'background .3s' }} />
                  ))}
                </div>
              </div>

              <div style={{ padding: '24px' }}>
                {!selectedSeat ? (
                  <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--muted)' }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>💺</div>
                    <div style={{ fontSize: 15 }}>Click a seat on the map to select it</div>
                  </div>
                ) : (
                  <>
                    {/* Selected seat info */}
                    <div style={{ background: getClassColor(selectedSeat.class).bg, borderRadius: 14, padding: 16, marginBottom: 20, border: `1.5px solid ${getClassColor(selectedSeat.class).light}` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, color: 'var(--muted)', marginBottom: 4 }}>Selected Seat</div>
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, letterSpacing: -1, color: getClassColor(selectedSeat.class).accent }}>{selectedSeat.seatNumber}</div>
                          <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2, textTransform: 'capitalize' }}>
                            {selectedSeat.class} · {selectedSeat.isWindow ? 'Window' : selectedSeat.isAisle ? 'Aisle' : 'Middle'}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'var(--ink)' }}>₹{flight.price[selectedSeat.class].toLocaleString()}</div>
                        </div>
                      </div>
                    </div>

                    {step === 1 && (
                      <button onClick={() => setStep(2)} className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: 15, fontWeight: 700, borderRadius: 14 }}>
                        Continue →
                      </button>
                    )}

                    {step === 2 && (
                      <div style={{ animation: 'fadeUp .3s ease' }}>
                        <div style={{ marginBottom: 16 }}>
                          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--muted)', marginBottom: 8 }}>Full Name</label>
                          <input className="input-base" value={passengerName} onChange={e => setPassengerName(e.target.value)} placeholder="Enter your name" />
                        </div>
                        <div style={{ marginBottom: 24 }}>
                          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--muted)', marginBottom: 8 }}>Email Address</label>
                          <input className="input-base" type="email" value={passengerEmail} onChange={e => setPassengerEmail(e.target.value)} placeholder="your@email.com" />
                        </div>

                        {/* Price breakdown */}
                        <div style={{ background: 'var(--surface)', borderRadius: 12, padding: 16, marginBottom: 20 }}>
                          {[
                            ['Base Fare', `₹${(flight.price[selectedSeat.class] * 0.85).toFixed(0)}`],
                            ['Taxes & Fees', `₹${(flight.price[selectedSeat.class] * 0.15).toFixed(0)}`],
                          ].map(([label, val]) => (
                            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>
                              <span>{label}</span><span>{val}</span>
                            </div>
                          ))}
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 16, paddingTop: 10, borderTop: '1px solid var(--border)', marginTop: 4 }}>
                            <span>Total</span>
                            <span style={{ color: 'var(--sky)' }}>₹{flight.price[selectedSeat.class].toLocaleString()}</span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: 10 }}>
                          <button onClick={() => setStep(1)} className="btn btn-ghost" style={{ flex: 1, padding: '13px' }}>← Back</button>
                          <button onClick={handleBook} disabled={booking || !passengerName || !passengerEmail} className="btn btn-primary"
                            style={{ flex: 2, padding: '13px', fontSize: 15, fontWeight: 700, borderRadius: 14, opacity: booking ? .7 : 1 }}>
                            {booking ? 'Booking...' : user ? 'Confirm Booking' : 'Sign In to Book'}
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* Flight info summary */}
                <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
                  {[['Gate', flight.gate], ['Terminal', flight.terminal], ['Aircraft', flight.aircraft]].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                      <span style={{ color: 'var(--muted)' }}>{k}</span>
                      <span style={{ fontWeight: 600 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SeatCell({ seat, selectedSeat, setSelectedSeat, classClr }) {
  const isSelected = selectedSeat?.seatNumber === seat.seatNumber;
  const isBooked = seat.isBooked;

  let bg = isBooked ? '#f1f5f9' : seat.isWindow ? '#fef9c3' : classClr.light;
  let border = isBooked ? '#e2e8f0' : isSelected ? classClr.accent : '#cbd5e1';
  let cursor = isBooked ? 'not-allowed' : 'pointer';
  if (isSelected) { bg = classClr.bg; }

  return (
    <div
      onClick={() => !isBooked && setSelectedSeat(seat)}
      title={`Seat ${seat.seatNumber}${seat.isWindow ? ' (Window)' : seat.isAisle ? ' (Aisle)' : ''}`}
      style={{
        height: 30,
        borderRadius: 6,
        background: bg,
        border: `1.5px solid ${border}`,
        cursor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 9,
        fontWeight: 700,
        color: isBooked ? '#cbd5e1' : isSelected ? classClr.accent : '#64748b',
        transition: 'all .15s',
        transform: isSelected ? 'scale(1.1)' : 'scale(1)',
        boxShadow: isSelected ? `0 0 0 2px ${classClr.accent}` : 'none',
        position: 'relative',
      }}
    >
      {isBooked ? '×' : seat.seatNumber}
    </div>
  );
}
