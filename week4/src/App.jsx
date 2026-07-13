import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import MyFirstReact from './components/MyFirstReact';
import StudentApp from './components/StudentApp';
import CalculateScore from './components/CalculateScore';
import Posts from './components/Posts';
import CohortStyling from './components/CohortStyling';
import CricketApp from './components/CricketApp';
import OfficeSpaceRentalApp from './components/OfficeSpaceRentalApp';
import EventExamplesApp from './components/EventExamplesApp';
import TicketBookingApp from './components/TicketBookingApp';
import BloggerApp from './components/BloggerApp';

const exercises = [
  { num: '01', path: '/ex1', label: 'My First React', sub: 'Setup & Hello World' },
  { num: '02', path: '/ex2', label: 'Student App', sub: 'Class Components' },
  { num: '03', path: '/ex3', label: 'Score Calculator', sub: 'Function Components' },
  { num: '04', path: '/ex4', label: 'Blog Posts', sub: 'Lifecycle Methods' },
  { num: '05', path: '/ex5', label: 'Cohort Details', sub: 'CSS Modules Styling' },
  { num: '09', path: '/ex9', label: 'Cricket App', sub: 'ES6 Features' },
  { num: '10', path: '/ex10', label: 'Office Spaces', sub: 'JSX & Expressions' },
  { num: '11', path: '/ex11', label: 'Event Examples', sub: 'Event Handling' },
  { num: '12', path: '/ex12', label: 'Ticket Booking', sub: 'Conditional Rendering' },
  { num: '13', path: '/ex13', label: 'Blogger App', sub: 'Multiple Conditions' },
];

function Home() {
  const navigate = useNavigate();
  return (
    <div className="page-content">
      <div className="home-hero">
        <h1>React Exercises Dashboard</h1>
        <p>10 mandatory hands-on exercises covering React fundamentals from components to ES6, event handling, and conditional rendering.</p>
        <div className="flex gap-3 items-center" style={{ justifyContent: 'center' }}>
          <span className="tag tag-success">Week 4</span>
          <span className="tag tag-accent">10 Exercises</span>
          <span className="tag tag-cyan">Mandatory</span>
        </div>
      </div>
      <div className="exercises-grid">
        {exercises.map(ex => (
          <div key={ex.path} className="ex-nav-card" onClick={() => navigate(ex.path)}>
            <div className="ex-num">Exercise {ex.num}</div>
            <div className="ex-title">{ex.label}</div>
            <div className="ex-desc">{ex.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopBar({ title, sub, num }) {
  return (
    <div className="topbar">
      <span className="topbar-badge">Exercise {num}</span>
      <span className="topbar-title">{title}</span>
      <span className="topbar-subtitle">{sub}</span>
    </div>
  );
}

function AppContent() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon">⚛</div>
            <div>
              <h1>ReactLab</h1>
              <p>Week 4 · Deepskilling</p>
            </div>
          </div>
        </div>
        <div className="sidebar-nav">
          <div className="sidebar-section-title">Exercises</div>
          <NavLink to="/" end className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
            <span className="nav-num">🏠</span>
            <span className="nav-label">Home</span>
          </NavLink>
          {exercises.map(ex => (
            <NavLink
              key={ex.path}
              to={ex.path}
              className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
            >
              <span className="nav-num">{ex.num}</span>
              <span className="nav-label">{ex.label}</span>
            </NavLink>
          ))}
        </div>
      </aside>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ex1" element={<><TopBar num="01" title="My First React" sub="Setup & Hello World" /><div className="page-content"><MyFirstReact /></div></>} />
          <Route path="/ex2" element={<><TopBar num="02" title="Student App" sub="Class Components" /><div className="page-content"><StudentApp /></div></>} />
          <Route path="/ex3" element={<><TopBar num="03" title="Score Calculator" sub="Function Components" /><div className="page-content"><CalculateScore /></div></>} />
          <Route path="/ex4" element={<><TopBar num="04" title="Blog Posts" sub="Lifecycle — componentDidMount" /><div className="page-content"><Posts /></div></>} />
          <Route path="/ex5" element={<><TopBar num="05" title="Cohort Details" sub="CSS Modules Styling" /><div className="page-content"><CohortStyling /></div></>} />
          <Route path="/ex9" element={<><TopBar num="09" title="Cricket App" sub="ES6 — map, filter, destructuring, spread" /><div className="page-content"><CricketApp /></div></>} />
          <Route path="/ex10" element={<><TopBar num="10" title="Office Space Rental" sub="JSX & Expressions" /><div className="page-content"><OfficeSpaceRentalApp /></div></>} />
          <Route path="/ex11" element={<><TopBar num="11" title="Event Examples" sub="Event Handling & Currency Convertor" /><div className="page-content"><EventExamplesApp /></div></>} />
          <Route path="/ex12" element={<><TopBar num="12" title="Ticket Booking" sub="Conditional Rendering" /><div className="page-content"><TicketBookingApp /></div></>} />
          <Route path="/ex13" element={<><TopBar num="13" title="Blogger App" sub="Multiple Conditional Rendering" /><div className="page-content"><BloggerApp /></div></>} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
