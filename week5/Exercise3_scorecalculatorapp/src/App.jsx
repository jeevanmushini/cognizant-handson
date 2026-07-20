import React from 'react'

function CalculateScore({ Name, School, Total, goal }) {
  const average = (Total / goal).toFixed(2)
  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px', width: '300px', margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <h2>Student Details</h2>
      <p><strong>Name:</strong> {Name}</p>
      <p><strong>School:</strong> {School}</p>
      <p><strong>Total:</strong> {Total}</p>
      <p><strong>Goal:</strong> {goal}</p>
      <h3><strong>Average Score:</strong> {average}</h3>
    </div>
  )
}

function App() {
  return (
    <div>
      <CalculateScore Name="John Doe" School="Greenwood High" Total={450} goal={5} />
    </div>
  )
}

export default App
