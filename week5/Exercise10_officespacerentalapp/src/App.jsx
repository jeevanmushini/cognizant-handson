import React from 'react'

function App() {
  const office = {
    name: 'Cognizant IT Park',
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&h=250&q=80',
    rent: 15000,
    address: 'DLF Cybercity, Hyderabad',
    rating: 4.8
  }

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', maxWidth: '400px', margin: '40px auto', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <img src={office.src} alt={office.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
      <div style={{ padding: '20px' }}>
        <h2 style={{ margin: '0 0 10px 0', color: '#333' }}>{office.name}</h2>
        <p style={{ margin: '5px 0', color: '#666' }}><strong>Address:</strong> {office.address}</p>
        <p style={{ margin: '5px 0', color: '#666' }}><strong>Monthly Rent:</strong> ${office.rent}</p>
        <p style={{ margin: '5px 0', color: '#e67e22', fontWeight: 'bold' }}>Rating: {office.rating} ★</p>
      </div>
    </div>
  )
}

export default App
