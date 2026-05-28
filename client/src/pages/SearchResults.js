import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function SearchResults() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('departure');
  const [filterClass, setFilterClass] = useState('all');

  const from = params.get('from');
  const to = params.get('to');
  const date = params.get('date');

  useEffect(() => {
    const fetchFlights = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get('/api/flights/search', { params: { from, to, date } });
        setFlights(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFlights();
  }, [from, to, date]);

  const sorted = [...flights].sort((a, b) => {
    if (sortBy === 'price') return a.price.economy - b.price.economy;
    if (sortBy === 'duration') return parseInt(a.duration) - parseInt(b.duration);
    return a.departure.localeCompare(b.departure);
  });

  const statusClass = (s) => {
    if (s === 'On Time') return 'badge-ontime';
    if (s === 'Delayed') return 'badge-delayed';
    if (s === 'Boarding') return 'badge-boarding';
    if (s === 'Departed') return 'badge-departed';
    return 'badge-ontime';
  };

  return (
    <div style={{ paddingTop: 88, minHeight: '100vh', background: 'var(--surface)' }}>
      {/* Header bar */}
      <div style={{ background: 'var(--ink)', padding: '20px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'white' }}>{from}</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="rgba(255,255,255,.4)"><path d="M4 11v2h12l-5.5 5.5 1.42 1.42L19.84 12l-7.92-7.92L10.5 5.5 16 11H4z"/></svg>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'white' }}>{to}</span>
            </div>
            <div style={{ color: 'rgba(255,255,255,.5)', fontSize: 14 }}>
              {date} · {flights.length} flights found
            </div>
          </div>
          <button onClick={() => navigate('/')} className="btn" style={{ background: 'rgba(255,255,255,.1)', color: 'white', border: '1px solid rgba(255,255,255,.15)', fontSize: 14 }}>
            ← Modify Search
          </button>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 28, paddingBottom: 60 }}>
        <div style={{ display: 'flex', gap: 24 }}>
          {/* Sidebar filters */}
          <div style={{ width: 240, flexShrink: 0 }}>
            <div style={{ background: 'var(--white)', borderRadius: 18, padding: 24, border: '1px solid var(--border)', position: 'sticky', top: 88 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Sort & Filter</h3>

              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', letterSpacing: .8, textTransform: 'uppercase', marginBottom: 12 }}>Sort By</div>
                {[['departure', 'Departure Time'], ['price', 'Lowest Price'], ['duration', 'Duration']].map(([val, label]) => (
                  <label key={val} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginBottom: 10 }}>
                    <input type="radio" name="sort" value={val} checked={sortBy === val} onChange={() => setSortBy(val)} style={{ accentColor: 'var(--sky)' }} />
                    <span style={{ fontSize: 14, color: sortBy === val ? 'var(--sky)' : 'var(--ink)' }}>{label}</span>
                  </label>
                ))}
              </div>

              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', letterSpacing: .8, textTransform: 'uppercase', marginBottom: 12 }}>Cabin Class</div>
                {[['all', 'All Classes'], ['economy', 'Economy'], ['business', 'Business'], ['first', 'First Class']].map(([val, label]) => (
                  <label key={val} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginBottom: 10 }}>
                    <input type="radio" name="class" value={val} checked={filterClass === val} onChange={() => setFilterClass(val)} style={{ accentColor: 'var(--sky)' }} />
                    <span style={{ fontSize: 14, color: filterClass === val ? 'var(--sky)' : 'var(--ink)' }}>{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          <div style={{ flex: 1 }}>
            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 80 }}><div className="spinner" /></div>
            ) : sorted.length === 0 ? (
              <div style={{ textAlign: 'center', paddingTop: 80 }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>✈️</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: 12 }}>No flights found</h3>
                <p style={{ color: 'var(--muted)' }}>Try different dates or cities</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {sorted.map((flight, i) => {
                  const selectedPrice = filterClass === 'all' ? flight.price.economy :
                    filterClass === 'economy' ? flight.price.economy :
                    filterClass === 'business' ? flight.price.business : flight.price.first;

                  return (
                    <div key={flight._id} style={{
                      background: 'var(--white)',
                      borderRadius: 18,
                      border: '1px solid var(--border)',
                      overflow: 'hidden',
                      animation: `fadeUp .4s ease ${i * 0.06}s both`,
                    }}>
                      <div style={{ padding: '24px 28px' }}>
                        {/* Airline + status */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--sky-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>✈️</div>
                            <div>
                              <div style={{ fontWeight: 600, fontSize: 14 }}>{flight.airline}</div>
                              <div style={{ fontSize: 12, color: 'var(--muted)' }}>{flight.flightNumber} · {flight.aircraft}</div>
                            </div>
                          </div>
                          <span className={`badge ${statusClass(flight.status)}`}>{flight.status}</span>
                        </div>

                        {/* Time route */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 20 }}>
                          <div style={{ textAlign: 'center' }}>
                            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, letterSpacing: -1 }}>{flight.departure}</div>
                            <div style={{ fontSize: 12, color: 'var(--muted)' }}>{flight.fromCode}</div>
                          </div>
                          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 20px' }}>
                            <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6 }}>{flight.duration}</div>
                            <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8 }}>
                              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--sky)"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                            </div>
                            <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 6 }}>Direct</div>
                          </div>
                          <div style={{ textAlign: 'center' }}>
                            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, letterSpacing: -1 }}>{flight.arrival}</div>
                            <div style={{ fontSize: 12, color: 'var(--muted)' }}>{flight.toCode}</div>
                          </div>
                        </div>

                        {/* Prices + book */}
                        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                          {(['economy', 'business', 'first']).map(cls => (
                            <button key={cls}
                              onClick={() => navigate(`/flights/${flight._id}?class=${cls}`)}
                              style={{
                                padding: '10px 18px',
                                borderRadius: 12,
                                border: '1.5px solid',
                                borderColor: cls === 'economy' ? 'var(--border)' : cls === 'business' ? '#dbeafe' : '#f3e8ff',
                                background: cls === 'economy' ? 'var(--surface)' : cls === 'business' ? 'var(--sky-light)' : '#f5f0ff',
                                cursor: 'pointer',
                                textAlign: 'left',
                                transition: 'all .2s',
                                fontFamily: 'var(--font-body)',
                              }}
                              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
                            >
                              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, color: 'var(--muted)', marginBottom: 2 }}>{cls}</div>
                              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17, color: cls === 'economy' ? 'var(--ink)' : cls === 'business' ? 'var(--sky)' : 'var(--violet)' }}>
                                ₹{flight.price[cls].toLocaleString()}
                              </div>
                            </button>
                          ))}
                          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                            <div style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'right' }}>
                              <div>Gate {flight.gate}</div>
                              <div>Terminal {flight.terminal}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
