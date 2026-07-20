import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom'
import { trainers } from './trainer'

function TrainerList() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Trainer List</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {trainers.map(t => (
          <li key={t.id} style={{ margin: '10px 0', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}>
            <Link to={`/trainer/${t.id}`} style={{ textDecoration: 'none', color: '#0056b3', fontWeight: 'bold' }}>
              {t.name} - {t.stream}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function TrainerDetail() {
  const { id } = useParams()
  const trainer = trainers.find(t => t.id === parseInt(id))

  if (!trainer) {
    return <h2>Trainer not found.</h2>
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', border: '1px solid #ddd', borderRadius: '5px', maxWidth: '400px', marginTop: '20px' }}>
      <h2>{trainer.name}</h2>
      <p><strong>Phone:</strong> {trainer.phone}</p>
      <p><strong>Email:</strong> {trainer.email}</p>
      <p><strong>Stream:</strong> {trainer.stream}</p>
      <p><strong>Skills:</strong> {trainer.skills}</p>
      <Link to="/" style={{ display: 'inline-block', marginTop: '15px', color: '#0056b3', textDecoration: 'none' }}>Back to List</Link>
    </div>
  )
}

function App() {
  return (
    <Router>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center' }}>Trainers Management System</h1>
        <Routes>
          <Route path="/" element={<TrainerList />} />
          <Route path="/trainer/:id" element={<TrainerDetail />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
