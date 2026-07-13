import { useState } from 'react';

const flights = [
  { id: 'AI-201', from: 'Delhi', to: 'Mumbai', dep: '06:00', arr: '08:10', price: 4200, seats: 42 },
  { id: 'SG-445', from: 'Bangalore', to: 'Chennai', dep: '09:30', arr: '10:45', price: 2800, seats: 18 },
  { id: '6E-832', from: 'Hyderabad', to: 'Kolkata', dep: '13:15', arr: '15:30', price: 5600, seats: 7 },
  { id: 'UK-987', from: 'Mumbai', to: 'Goa', dep: '16:45', arr: '17:50', price: 3100, seats: 31 },
];

function GuestView() {
  return (
    <div className="auth-area guest">
      <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>✈️</div>
      <h3 style={{ color: 'var(--warning)', marginBottom: 8 }}>Welcome, Guest!</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 16 }}>
        You can browse available flights below. Please log in to book tickets.
      </p>
      <span className="tag tag-warning">🔒 Login required to book</span>
    </div>
  );
}

function UserView({ onLogout }) {
  const [booked, setBooked] = useState([]);
  const bookFlight = id => setBooked(prev => prev.includes(id) ? prev : [...prev, id]);

  return (
    <div className="auth-area logged-in">
      <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>👤</div>
      <h3 style={{ color: 'var(--success)', marginBottom: 8 }}>Welcome back, User!</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 16 }}>
        You are logged in. You can now book flight tickets.
      </p>
      {booked.length > 0 && (
        <div className="alert alert-success">
          ✅ Booked: {booked.join(', ')}
        </div>
      )}
      <div style={{ marginTop: 16 }}>
        {flights.map(f => (
          <div key={f.id} style={{ marginBottom: 8 }}>
            <button
              className={`btn ${booked.includes(f.id) ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => bookFlight(f.id)}
              disabled={booked.includes(f.id)}
              style={{ width: '100%', justifyContent: 'space-between' }}
            >
              <span>{f.id} · {f.from} → {f.to}</span>
              <span>{booked.includes(f.id) ? '✓ Booked' : `₹${f.price}`}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TicketBookingApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="exercise-card">
      <h2>Exercise 12 — Ticket Booking App</h2>
      <p className="desc">
        Guest users can browse flight details while only logged-in users can book tickets.
        Implements conditional rendering using Login/Logout state toggle.
      </p>

      <div className="flex gap-3 items-center" style={{ marginBottom: 24 }}>
        <span className={`tag ${isLoggedIn ? 'tag-success' : 'tag-warning'}`}>
          {isLoggedIn ? '✓ Logged In' : '⚠ Guest Mode'}
        </span>
        <button
          className={`btn ${isLoggedIn ? 'btn-danger' : 'btn-success'}`}
          onClick={() => setIsLoggedIn(v => !v)}
        >
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
      </div>

      <div className="grid-2 gap-4" style={{ marginBottom: 24 }}>
        {isLoggedIn ? <UserView onLogout={() => setIsLoggedIn(false)} /> : <GuestView />}
        <div>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>Available Flights</h3>
          <div className="flight-table">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Flight</th>
                  <th>Route</th>
                  <th>Time</th>
                  <th>Seats</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {flights.map(f => (
                  <tr key={f.id}>
                    <td><span className="tag tag-accent">{f.id}</span></td>
                    <td>{f.from} → {f.to}</td>
                    <td style={{ color: 'var(--accent2)' }}>{f.dep} – {f.arr}</td>
                    <td>
                      <span className={`tag ${f.seats < 15 ? 'tag-warning' : 'tag-success'}`}>{f.seats}</span>
                    </td>
                    <td style={{ fontWeight: 700 }}>₹{f.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
