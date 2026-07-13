import { useState } from 'react';

function ScoreCalculator({ name, school, total, goal }) {
  const percentage = ((total / goal) * 100).toFixed(2);
  const grade = percentage >= 90 ? 'A+' : percentage >= 75 ? 'A' : percentage >= 60 ? 'B' : percentage >= 50 ? 'C' : 'F';
  const color = percentage >= 75 ? 'var(--success)' : percentage >= 50 ? 'var(--warning)' : 'var(--danger)';

  return (
    <div className="info-card mt-4" style={{ borderColor: color, borderWidth: 1 }}>
      <div className="flex gap-4 flex-wrap">
        <div style={{ flex: 1 }}>
          <h3>{name}</h3>
          <p style={{ marginBottom: 8 }}><strong style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>School:</strong> {school}</p>
          <p><strong style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Score:</strong> {total} / {goal}</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color }}>{percentage}%</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color }}>Grade: {grade}</div>
        </div>
      </div>
    </div>
  );
}

export default function CalculateScore() {
  const [form, setForm] = useState({ name: 'John Smith', school: 'Springfield High', total: 420, goal: 500 });

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.name === 'name' || e.target.name === 'school' ? e.target.value : Number(e.target.value) }));

  return (
    <div className="exercise-card">
      <h2>Exercise 3 — Score Calculator</h2>
      <p className="desc">
        A function component <strong>CalculateScore</strong> that accepts Name, School, Total and Goal
        as props to calculate and display the average score percentage.
      </p>
      <div className="grid-2 gap-4">
        <div className="form-group">
          <label>Student Name</label>
          <input className="input-field" name="name" value={form.name} onChange={handle} />
        </div>
        <div className="form-group">
          <label>School</label>
          <input className="input-field" name="school" value={form.school} onChange={handle} />
        </div>
        <div className="form-group">
          <label>Total Score Obtained</label>
          <input className="input-field" type="number" name="total" value={form.total} onChange={handle} />
        </div>
        <div className="form-group">
          <label>Goal (Maximum Marks)</label>
          <input className="input-field" type="number" name="goal" value={form.goal} onChange={handle} />
        </div>
      </div>
      <ScoreCalculator {...form} />
    </div>
  );
}
