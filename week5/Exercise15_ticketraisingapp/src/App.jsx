import React, { useState } from 'react'

function ComplaintRegister() {
  const [employeeName, setEmployeeName] = useState('')
  const [complaint, setComplaint] = useState('')
  const [referenceId, setReferenceId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!employeeName.trim() || !complaint.trim()) {
      alert('Please fill out all fields.')
      return
    }
    const randomRef = Math.floor(100000 + Math.random() * 900000)
    setReferenceId(randomRef)
  }

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px', fontFamily: 'Arial, sans-serif' }}>
      <h3>Register a Complaint</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Employee Name:</label>
          <input 
            type="text" 
            value={employeeName} 
            onChange={(e) => setEmployeeName(e.target.value)} 
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Complaint Description:</label>
          <textarea 
            rows="5"
            value={complaint} 
            onChange={(e) => setComplaint(e.target.value)} 
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px', width: '100%', cursor: 'pointer', backgroundColor: '#d9534f', color: '#fff', border: 'none', borderRadius: '4px' }}>
          Submit Complaint
        </button>
      </form>

      {referenceId && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#dff0d8', border: '1px solid #d6e9c6', borderRadius: '4px', color: '#3c763d' }}>
          <h4>Complaint Submitted Successfully!</h4>
          <p>Dear {employeeName}, your reference ID is: <strong>{referenceId}</strong></p>
        </div>
      )}
    </div>
  )
}

function App() {
  return <ComplaintRegister />
}

export default App
