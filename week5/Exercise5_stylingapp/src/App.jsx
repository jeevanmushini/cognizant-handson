import React from 'react'
import styles from './Cohort.module.css'

function App() {
  const cohorts = [
    { id: 1, name: 'AWS Cloud Architect', start: '2026-06-01', size: 25, status: 'Active' },
    { id: 2, name: 'Full Stack Java FSE', start: '2026-05-15', size: 30, status: 'Active' },
    { id: 3, name: 'React Development', start: '2026-04-10', size: 20, status: 'Completed' },
    { id: 4, name: 'Data Science Bootcamp', start: '2026-03-01', size: 18, status: 'Completed' }
  ]

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Cognizant Academy Cohorts</h1>
      <div className={styles.cohortList}>
        {cohorts.map(c => {
          const isCompleted = c.status === 'Completed'
          return (
            <div 
              key={c.id} 
              className={`${styles.cohortCard} ${isCompleted ? styles.completedCard : ''}`}
            >
              <div className={styles.cohortHeader}>
                <h3 className={styles.cohortName}>{c.name}</h3>
                <span className={`${styles.badge} ${isCompleted ? styles.badgeCompleted : styles.badgeActive}`}>
                  {c.status}
                </span>
              </div>
              <div className={styles.details}>
                <p>Start Date: {c.start} | Batch Size: {c.size}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App
