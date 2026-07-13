import { useState } from 'react';

const allPlayers = [
  { name: 'Virat Kohli', score: 82 },
  { name: 'Rohit Sharma', score: 65 },
  { name: 'Shubman Gill', score: 91 },
  { name: 'Shreyas Iyer', score: 55 },
  { name: 'KL Rahul', score: 78 },
  { name: 'Hardik Pandya', score: 44 },
  { name: 'Ravindra Jadeja', score: 38 },
  { name: 'Jasprit Bumrah', score: 12 },
  { name: 'Mohammed Siraj', score: 8 },
  { name: 'Axar Patel', score: 63 },
  { name: 'Yashasvi Jaiswal', score: 95 },
];

const t20Players = ['Virat Kohli', 'Rohit Sharma', 'KL Rahul'];
const ranjiTrophyPlayers = ['Shubman Gill', 'Axar Patel', 'Shreyas Iyer'];

export default function CricketApp() {
  const [flag, setFlag] = useState(true);

  const scoredPlayers = allPlayers.map(p => ({ ...p, display: `${p.name} — ${p.score} runs` }));
  const lowScorers = allPlayers.filter(p => p.score < 70);
  const [oddTeam, evenTeam] = allPlayers.reduce(
    ([odd, even], p, i) => i % 2 === 0 ? [[...odd, p], even] : [odd, [...even, p]],
    [[], []]
  );
  const mergedSquad = [...t20Players, ...ranjiTrophyPlayers];

  return (
    <div className="exercise-card">
      <h2>Exercise 9 — Cricket App (ES6 Features)</h2>
      <p className="desc">
        Demonstrates ES6 <strong>map()</strong>, <strong>filter()</strong>, <strong>destructuring</strong>, and <strong>spread/merge</strong> in React components.
        Toggle between two views using the flag variable.
      </p>
      <div className="flex gap-3 items-center" style={{ marginBottom: 20 }}>
        <button className="btn btn-primary" onClick={() => setFlag(f => !f)}>
          Toggle Flag — Currently: <strong>{flag ? 'true' : 'false'}</strong>
        </button>
        <span className={`tag ${flag ? 'tag-success' : 'tag-warning'}`}>{flag ? 'ListofPlayers' : 'IndianPlayers'}</span>
      </div>

      {flag ? (
        <div>
          <div className="info-card" style={{ marginBottom: 16 }}>
            <h3>🏏 ListofPlayers (map + filter)</h3>
            <p style={{ marginBottom: 12 }}>All 11 players using <code style={{ color: 'var(--accent-light)' }}>map()</code>:</p>
            <div className="flex gap-2 flex-wrap">
              {scoredPlayers.map((p, i) => (
                <span key={i} className="player-chip">
                  {p.name} <span className="score">{p.score}</span>
                </span>
              ))}
            </div>
            <hr className="divider" />
            <p style={{ marginBottom: 12 }}>Players with score <strong style={{ color: 'var(--danger)' }}>below 70</strong> using <code style={{ color: 'var(--accent-light)' }}>filter()</code>:</p>
            <div className="flex gap-2 flex-wrap">
              {lowScorers.map((p, i) => (
                <span key={i} className="player-chip" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}>
                  {p.name} <span className="score">{p.score}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="grid-2 gap-4">
            <div className="info-card">
              <h3>🔴 Odd Team Players (Destructuring)</h3>
              <div className="flex gap-2 flex-wrap mt-4">
                {oddTeam.map((p, i) => (
                  <span key={i} className="player-chip" style={{ borderColor: 'var(--accent)' }}>{p.name}</span>
                ))}
              </div>
            </div>
            <div className="info-card">
              <h3>🔵 Even Team Players (Destructuring)</h3>
              <div className="flex gap-2 flex-wrap mt-4">
                {evenTeam.map((p, i) => (
                  <span key={i} className="player-chip" style={{ borderColor: 'var(--accent2)' }}>{p.name}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="info-card mt-4">
            <h3>🏆 Merged Squad — T20 + Ranji Trophy (Spread <code style={{ color: 'var(--accent-light)' }}>...</code>)</h3>
            <div className="flex gap-2 flex-wrap mt-4">
              {mergedSquad.map((name, i) => (
                <span key={i} className="player-chip" style={{ borderColor: 'var(--success)' }}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
