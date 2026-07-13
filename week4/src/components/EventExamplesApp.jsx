import { useState, useCallback } from 'react';

function CounterSection() {
  const [count, setCount] = useState(0);
  const [log, setLog] = useState([]);

  const addLog = msg => setLog(prev => [`${new Date().toLocaleTimeString()} — ${msg}`, ...prev].slice(0, 5));

  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  const sayHello = useCallback(() => {
    addLog('Hello! Counter was incremented.');
  }, []);

  const handleIncrement = () => {
    increment();
    sayHello();
  };

  const handleDecrement = () => setCount(c => c - 1);

  return (
    <div className="info-card">
      <h3>Counter (Multiple Methods on Increment)</h3>
      <div className="counter-display">{count}</div>
      <div className="flex gap-3 items-center" style={{ justifyContent: 'center', marginBottom: 16 }}>
        <button className="btn btn-success" onClick={handleIncrement}>⬆ Increment</button>
        <button className="btn btn-danger" onClick={handleDecrement}>⬇ Decrement</button>
      </div>
      {log.length > 0 && (
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          {log.map((entry, i) => <div key={i}>{entry}</div>)}
        </div>
      )}
    </div>
  );
}

function SayWelcomeSection() {
  const [msg, setMsg] = useState('');
  const greet = arg => setMsg(`You called greet with: "${arg}"`);
  return (
    <div className="info-card">
      <h3>Say Welcome (Argument Passing)</h3>
      <div className="flex gap-3 mt-4">
        <button className="btn btn-primary" onClick={() => greet('welcome')}>Say Welcome</button>
        <button className="btn btn-secondary" onClick={() => greet('hello')}>Say Hello</button>
      </div>
      {msg && <div className="alert alert-info mt-4">{msg}</div>}
    </div>
  );
}

function SyntheticEventSection() {
  const [clicked, setClicked] = useState(false);
  const onPress = e => {
    e.preventDefault();
    setClicked(true);
    setTimeout(() => setClicked(false), 2000);
  };
  return (
    <div className="info-card">
      <h3>Synthetic Event (OnPress)</h3>
      <button className="btn btn-warning mt-4" onClick={onPress}>Press Me (Synthetic Event)</button>
      {clicked && <div className="alert alert-success mt-4">🎉 I was clicked!</div>}
    </div>
  );
}

function CurrencyConvertor() {
  const [rupees, setRupees] = useState('');
  const [euro, setEuro] = useState(null);
  const RATE = 0.011;

  const handleSubmit = e => {
    e.preventDefault();
    const val = parseFloat(rupees);
    if (!isNaN(val) && val > 0) setEuro((val * RATE).toFixed(4));
  };

  return (
    <div className="info-card">
      <h3>Currency Convertor — INR → Euro</h3>
      <form onSubmit={handleSubmit} className="mt-4">
        <div className="form-group">
          <label>Indian Rupees (₹)</label>
          <input
            className="input-field"
            type="number"
            placeholder="Enter amount in INR"
            value={rupees}
            onChange={e => setRupees(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">Convert to Euro</button>
      </form>
      {euro !== null && (
        <div className="alert alert-success mt-4">
          ₹{parseFloat(rupees).toLocaleString()} = <strong>€{euro}</strong>
          <span style={{ fontSize: '0.75rem', marginLeft: 8, color: 'var(--text-muted)' }}>(Rate: 1 INR = {RATE} EUR)</span>
        </div>
      )}
    </div>
  );
}

export default function EventExamplesApp() {
  return (
    <div className="exercise-card">
      <h2>Exercise 11 — Event Examples App</h2>
      <p className="desc">
        Handles various React events: counter with multiple method calls on Increment, argument passing via "Say Welcome",
        synthetic events with OnPress, and a Currency Convertor (INR → Euro).
      </p>
      <div className="grid-2 gap-4">
        <CounterSection />
        <SayWelcomeSection />
        <SyntheticEventSection />
        <CurrencyConvertor />
      </div>
    </div>
  );
}
