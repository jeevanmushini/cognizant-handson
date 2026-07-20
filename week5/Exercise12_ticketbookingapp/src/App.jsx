import React from 'react'

function GuestPage({ onLogin }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2>Welcome Guest User</h2>
      <p>Browse Flight Details and schedule info.</p>
      <div style={{ margin: '20px auto', border: '1px solid #ddd', padding: '15px', maxWidth: '400px', borderRadius: '5px' }}>
        <h4>Available Flights</h4>
        <p>Flight AI-101 - NY to London - 10:00 AM</p>
        <p>Flight EK-202 - Dubai to Delhi - 03:00 PM</p>
      </div>
      <button onClick={onLogin} style={{ padding: '10px 20px', fontSize: '1rem', cursor: 'pointer' }}>Login to Book Ticket</button>
    </div>
  )
}

function UserPage({ onLogout }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2>Welcome Back, Registered User!</h2>
      <p>Secure Flight Booking is now available.</p>
      <div style={{ margin: '20px auto', border: '1px solid #28a745', padding: '15px', maxWidth: '400px', borderRadius: '5px', backgroundColor: '#e8f5e9' }}>
        <h4>Book flight ticket</h4>
        <button onClick={() => alert('Ticket Booked Successfully!')} style={{ padding: '8px 16px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Book Now</button>
      </div>
      <button onClick={onLogout} style={{ padding: '10px 20px', fontSize: '1rem', cursor: 'pointer' }}>Logout</button>
    </div>
  )
}

class App extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      isLoggedIn: false
    }
  }

  handleLogin = () => {
    this.setState({ isLoggedIn: true })
  }

  handleLogout = () => {
    this.setState({ isLoggedIn: false })
  }

  render() {
    return (
      <div style={{ fontFamily: 'Segoe UI, sans-serif', padding: '20px' }}>
        <h1 style={{ textAlign: 'center' }}>Air ticket booking System</h1>
        {this.state.isLoggedIn ? (
          <UserPage onLogout={this.handleLogout} />
        ) : (
          <GuestPage onLogin={this.handleLogin} />
        )}
      </div>
    )
  }
}

export default App
