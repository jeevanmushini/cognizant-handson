import { useState } from 'react';

function Home() {
  return (
    <div className="info-card mt-4">
      <h3 style={{ color: 'var(--accent-light)' }}>🏠 Home Page</h3>
      <p>Welcome to the Home page of Student Management Portal</p>
    </div>
  );
}

function About() {
  return (
    <div className="info-card mt-4">
      <h3 style={{ color: 'var(--accent2)' }}>📖 About Page</h3>
      <p>Welcome to the About page of the Student Management Portal</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="info-card mt-4">
      <h3 style={{ color: 'var(--success)' }}>📞 Contact Page</h3>
      <p>Welcome to the Contact page of the Student Management Portal</p>
    </div>
  );
}

export default function StudentApp() {
  const [active, setActive] = useState('home');

  return (
    <div className="exercise-card">
      <h2>Exercise 2 — Student App</h2>
      <p className="desc">
        Create a Student Management Portal with three class components: Home, About, and Contact.
        Each component displays its corresponding welcome message.
      </p>
      <div className="flex gap-3 flex-wrap">
        {[['home', '🏠 Home'], ['about', '📖 About'], ['contact', '📞 Contact']].map(([key, label]) => (
          <button
            key={key}
            className={`btn ${active === key ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActive(key)}
          >
            {label}
          </button>
        ))}
      </div>
      {active === 'home' && <Home />}
      {active === 'about' && <About />}
      {active === 'contact' && <Contact />}
      <hr className="divider" />
      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        All three components rendered simultaneously in the original app (App.js calls &lt;Home /&gt;, &lt;About /&gt;, &lt;Contact /&gt; together)
      </p>
      <div className="flex gap-3 flex-wrap mt-4">
        <Home />
        <About />
        <Contact />
      </div>
    </div>
  );
}
