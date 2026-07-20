import React, { createContext, useContext, useState } from 'react'

const ThemeContext = createContext()

function EmployeeCard({ employee }) {
  const { theme, toggleTheme } = useContext(ThemeContext)
  
  const cardStyle = {
    padding: '15px',
    margin: '10px 0',
    borderRadius: '8px',
    border: '1px solid #ccc',
    backgroundColor: theme === 'light' ? '#ffffff' : '#333333',
    color: theme === 'light' ? '#000000' : '#ffffff',
    transition: 'all 0.3s ease'
  }

  const buttonStyle = {
    padding: '8px 16px',
    cursor: 'pointer',
    backgroundColor: theme === 'light' ? '#007bff' : '#ffc107',
    color: theme === 'light' ? '#ffffff' : '#000000',
    border: 'none',
    borderRadius: '4px',
    fontWeight: 'bold'
  }

  return (
    <div style={cardStyle}>
      <h4>{employee.name}</h4>
      <p>Role: {employee.role}</p>
      <p>Theme: {theme.toUpperCase()}</p>
      <button style={buttonStyle} onClick={toggleTheme}>Toggle Theme</button>
    </div>
  )
}

function EmployeeList() {
  const employees = [
    { id: 1, name: 'Amit Sharma', role: 'Full Stack Engineer' },
    { id: 2, name: 'Sophia Smith', role: 'Project Manager' }
  ]

  return (
    <div>
      <h3>Employee List</h3>
      {employees.map(emp => (
        <EmployeeCard key={emp.id} employee={emp} />
      ))}
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{ fontFamily: 'Segoe UI, sans-serif', padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
        <h2>Employee Management Dashboard</h2>
        <EmployeeList />
      </div>
    </ThemeContext.Provider>
  )
}

export default App
export { ThemeContext }
