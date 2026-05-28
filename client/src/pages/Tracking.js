import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const STATUS_CONFIG = {
  'On Time': { color: '#10b981', bg: '#d1fae5', label: 'On Time' },
  'Delayed': { color: '#f59e0b', bg: '#fef3c7', label: 'Delayed' },
  'Boarding': { color: '#0057ff', bg: '#dbeafe', label: 'Boarding' },
  'Departed': { color: '#6b7280', bg: '#f3f4f6', label: 'Departed' },
  'Cancelled': { color: '#ef4444', bg: '#fee2e2', label: 'Cancelled' },
};

function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, letterSpacing: -1, color: 'white' }}>
      {time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
    </span>
  );
}

export default function Tracking() {
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [view, setView] = useState('departures'); // 'departures' | 'arrivals'
  const [statusFilter, setStatusFilter] = useState('all');
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const fetchFlights = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/flights');
      setFlights(data);
      setLastRefresh(new Date());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFlights();
    const interval = setInterval(fetchFlights, 30000); // refresh every 30s
    return () => clearInterval(interval);
  }, [fetchFlights]);

  const filtered = flights.filter(f => {
    const matchSearch = !search ||
      f.flightNumber.toLowerCase().includes(search.toLowerCase()) ||
      f.from.toLowerCase().includes(search.toLowerCase()) ||
      f.to.toLowerCase().includes(search.toLowerCase()) ||
      f.fromCode.toLowerCase().includes(search.toLowerCase()) ||
      f.toCode.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || f.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = {
    ontime: flights.filter(f => f.status === 'On Time').length,
    delayed: flights.filter(f => f.status === 'Delayed').length,
    boarding: flights.filter(f => f.status === 'Boarding').length,
    departed: flights.filter(f => f.status === 'Departed').length,
  };

  return (
    <div style={{ minHeight: '100vh', background: '#05070f', paddingTop: 68 }}>
      {/* Dark header board */}
      <div style={{
        background: 'linear-gradient(180deg, #080c1e 0%, #0d1630 100%)',
        borderBottom: '1px solid rgba(255,255,255,.06)',
        padding: '28px 0 0',
      }}>
        <div className="container">
          {/* Top row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(16,185,129,.15)', border: '1px solid rgba(16,185,129,.3)', borderRadius: 100, padding: '5px 14px', marginBottom: 14 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', animation: 'pulse 2s infinite' }} />
                <span style={{ color: '#10b981', fontSize: 12, fontWeight: 600, letterSpacing: .5 }}>LIVE TRACKING</span>
              </div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 800, color: 'white', letterSpacing: -1.5, marginBottom: 6 }}>
                Flight Departures
              </h1>
              <div style={{ color: 'rgba(255,255,255,.35)', fontSize: 13 }}>
                Last updated {lastRefresh.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Clock />
              <div style={{ color: 'rgba(255,255,255,.4)', fontSize: 13, marginTop: 4 }}>
                {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
            {[
              { label: 'On Time', count: stats.ontime, color: '#10b981', filter: 'On Time' },
              { label: 'Delayed', count: stats.delayed, color: '#f59e0b', filter: 'Delayed' },
              { label: 'Boarding', count: stats.boarding, color: '#0057ff', filter: 'Boarding' },
              { label: 'Departed', count: stats.departed, color: '#6b7280', filter: 'Departed' },
              { label: 'All Flights', count: flights.length, color: 'rgba(255,255,255,.5)', filter: 'all' },
            ].map(stat => (
              <button key={stat.label}
                onClick={() => setStatusFilter(stat.filter)}
                style={{
                  padding: '12px 20px',
                  borderRadius: 12,
                  border: `1px solid ${statusFilter === stat.filter ? stat.color : 'rgba(255,255,255,.08)'}`,
                  background: statusFilter === stat.filter ? `${stat.color}20` : 'rgba(255,255,255,.04)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all .2s',
                  fontFamily: 'var(--font-body)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: stat.color, lineHeight: 1 }}>{stat.count}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,.4)', marginTop: 4, letterSpacing: .4 }}>{stat.label}</div>
              </button>
            ))}
          </div>

          {/* Search & view toggle */}
          <div style={{ display: 'flex', gap: 12, paddingBottom: 20, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
              <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16, opacity: .5 }}>🔍</span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by flight, city or code..."
                style={{
                  width: '100%',
                  padding: '11px 14px 11px 42px',
                  borderRadius: 12,
                  border: '1.5px solid rgba(255,255,255,.1)',
                  background: 'rgba(255,255,255,.06)',
                  color: 'white',
                  fontSize: 14,
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                }}
              />
            </div>
            <div style={{ display: 'flex', background: 'rgba(255,255,255,.06)', borderRadius: 12, padding: 4, gap: 4 }}>
              {['departures', 'arrivals'].map(v => (
                <button key={v} onClick={() => setView(v)} style={{
                  padding: '8px 16px', borderRadius: 9, border: 'none',
                  background: view === v ? 'rgba(255,255,255,.12)' : 'transparent',
                  color: view === v ? 'white' : 'rgba(255,255,255,.4)',
                  fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  transition: 'all .2s',
                }}>
                  {v === 'departures' ? '🛫 Departures' : '🛬 Arrivals'}
                </button>
              ))}
            </div>
            <button onClick={fetchFlights} style={{
              padding: '10px 18px', borderRadius: 12,
              border: '1px solid rgba(255,255,255,.1)', background: 'rgba(255,255,255,.06)',
              color: 'rgba(255,255,255,.7)', fontSize: 13, fontWeight: 600, cursor: 'pointer',
              fontFamily: 'var(--font-body)',
            }}>
              ↻ Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Board */}
      <div className="container" style={{ paddingTop: 24, paddingBottom: 60 }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 80 }}>
            <div className="spinner" style={{ borderColor: 'rgba(255,255,255,.2)', borderTopColor: 'var(--sky)' }} />
          </div>
        ) : (
          <>
            {/* Table header */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '100px 120px 1fr 1fr 80px 80px 100px 120px',
              gap: 12,
              padding: '10px 20px',
              marginBottom: 8,
            }}>
              {['FLIGHT', 'AIRLINE', 'FROM', 'TO', 'DEPARTS', 'ARRIVES', 'GATE', 'STATUS'].map(col => (
                <div key={col} style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: 'rgba(255,255,255,.25)', textTransform: 'uppercase' }}>{col}</div>
              ))}
            </div>

            {/* Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {filtered.map((flight, i) => {
                const cfg = STATUS_CONFIG[flight.status] || STATUS_CONFIG['On Time'];
                return (
                  <div key={flight._id}
                    onClick={() => navigate(`/flights/${flight._id}`)}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '100px 120px 1fr 1fr 80px 80px 100px 120px',
                      gap: 12,
                      padding: '16px 20px',
                      background: 'rgba(255,255,255,.03)',
                      borderRadius: 12,
                      border: '1px solid rgba(255,255,255,.05)',
                      cursor: 'pointer',
                      transition: 'all .2s',
                      animation: `fadeIn .4s ease ${i * 0.03}s both`,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,87,255,.1)'; e.currentTarget.style.borderColor = 'rgba(0,87,255,.3)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.05)'; }}
                  >
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'white', fontSize: 15 }}>{flight.flightNumber}</div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,.5)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{flight.airline}</div>
                    <div>
                      <div style={{ fontWeight: 600, color: 'rgba(255,255,255,.85)', fontSize: 14 }}>{flight.from}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,.3)', marginTop: 2 }}>{flight.fromCode}</div>
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: 'rgba(255,255,255,.85)', fontSize: 14 }}>{flight.to}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,.3)', marginTop: 2 }}>{flight.toCode}</div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'white', fontSize: 15 }}>{flight.departure}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'rgba(255,255,255,.6)', fontSize: 15 }}>{flight.arrival}</div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,.5)' }}>{flight.gate} / {flight.terminal}</div>
                    <div>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 5,
                        padding: '4px 10px', borderRadius: 100,
                        background: cfg.bg + '20',
                        border: `1px solid ${cfg.color}40`,
                        fontSize: 11, fontWeight: 700, color: cfg.color,
                        letterSpacing: .4,
                      }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.color, flexShrink: 0 }} />
                        {cfg.label}
                      </span>
                    </div>
                  </div>
                );
              })}

              {filtered.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'rgba(255,255,255,.3)' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                  <div style={{ fontSize: 18, fontFamily: 'var(--font-display)' }}>No flights match your search</div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
