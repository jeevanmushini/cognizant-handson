export default function MyFirstReact() {
  return (
    <div className="exercise-card">
      <h2>Exercise 1 — My First React App</h2>
      <p className="desc">
        Create a new React Application with the name "myfirstreact" and print a welcome heading on the page.
      </p>
      <div style={{
        background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.1))',
        border: '1px solid rgba(124,58,237,0.25)',
        borderRadius: '14px',
        padding: '48px 32px',
        textAlign: 'center',
      }}>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #a78bfa, #06b6d4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '-0.02em',
          marginBottom: '16px',
        }}>
          Welcome to the first session of React
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          App Name: <strong style={{ color: 'var(--accent-light)' }}>myfirstreact</strong> · Running on localhost:3000
        </p>
      </div>
      <div className="mt-6">
        <div className="info-card">
          <h3>What was done</h3>
          <p>
            Created a React application using <code style={{ color: 'var(--accent-light)', background: 'rgba(124,58,237,0.12)', padding: '2px 6px', borderRadius: '4px' }}>create-react-app</code> tool,
            replaced the default App.js content with a heading component, and ran the application using <code style={{ color: 'var(--accent-light)', background: 'rgba(124,58,237,0.12)', padding: '2px 6px', borderRadius: '4px' }}>npm start</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
