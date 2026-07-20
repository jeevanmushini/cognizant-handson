import React from 'react'

function ListofPlayers({ players }) {
  const highScorers = players.filter(player => player.score >= 70)

  return (
    <div style={{ margin: '20px' }}>
      <h3>List of Players (Scores &gt;= 70)</h3>
      <ul>
        {highScorers.map((player, index) => (
          <li key={index}>
            {player.name} - {player.score} runs
          </li>
        ))}
      </ul>
    </div>
  )
}

function IndianPlayers({ players }) {
  const [p1, p2, p3, p4, ...rest] = players
  const oddTeam = [p1, p3]
  const evenTeam = [p2, p4]

  return (
    <div style={{ margin: '20px' }}>
      <h3>Indian Players Destructured Team</h3>
      <div>
        <h4>Odd Team Players</h4>
        <ul>
          {oddTeam.map((p, idx) => p && <li key={idx}>{p.name}</li>)}
        </ul>
      </div>
      <div>
        <h4>Even Team Players</h4>
        <ul>
          {evenTeam.map((p, idx) => p && <li key={idx}>{p.name}</li>)}
        </ul>
      </div>
    </div>
  )
}

function App() {
  const players = [
    { name: 'Virat Kohli', score: 85 },
    { name: 'Rohit Sharma', score: 95 },
    { name: 'KL Rahul', score: 45 },
    { name: 'Shikhar Dhawan', score: 72 },
    { name: 'Rishabh Pant', score: 30 },
    { name: 'Hardik Pandya', score: 110 },
    { name: 'Ravindra Jadeja', score: 65 },
    { name: 'Jasprit Bumrah', score: 10 },
    { name: 'Mohammed Shami', score: 5 },
    { name: 'Yuzvendra Chahal', score: 2 },
    { name: 'Bhuvneshwar Kumar', score: 15 }
  ]

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h2>Cricket Application</h2>
      <ListofPlayers players={players} />
      <IndianPlayers players={players} />
    </div>
  )
}

export default App
