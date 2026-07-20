import React from 'react'

function CohortList({ cohorts }) {
  if (!cohorts || cohorts.length === 0) {
    return <div data-testid="empty-message">No cohorts available.</div>
  }

  return (
    <div>
      <h2>Cohort Dashboard</h2>
      <ul data-testid="cohort-list">
        {cohorts.map(c => (
          <li key={c.id} data-testid="cohort-item">
            {c.name} - {c.status}
          </li>
        ))}
      </ul>
    </div>
  )
}

function App() {
  const cohorts = [
    { id: 1, name: 'AWS Cloud Architect', status: 'Active' },
    { id: 2, name: 'React Development', status: 'Completed' }
  ]
  return <CohortList cohorts={cohorts} />
}

export default App
export { CohortList }
