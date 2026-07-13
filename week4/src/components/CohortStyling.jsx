import styles from './CohortDetails.module.css';

const cohortData = [
  { id: 'C001', code: 'REACT-2024-Q1', name: 'React Fundamentals', status: 'ongoing', trainer: 'Alice Johnson', start: '2024-01-15', end: '2024-03-15', count: 32 },
  { id: 'C002', code: 'JAVA-2023-Q4', name: 'Java Spring Boot', status: 'completed', trainer: 'Bob Smith', start: '2023-10-01', end: '2023-12-31', count: 28 },
  { id: 'C003', code: 'NODE-2024-Q1', name: 'Node.js Advanced', status: 'ongoing', trainer: 'Carol White', start: '2024-02-01', end: '2024-04-01', count: 24 },
  { id: 'C004', code: 'PYTHON-2023-Q3', name: 'Python for ML', status: 'completed', trainer: 'Dave Brown', start: '2023-07-01', end: '2023-09-30', count: 30 },
];

function CohortDetail({ cohort }) {
  const isOngoing = cohort.status === 'ongoing';
  return (
    <div className={styles.box}>
      <h3 className={isOngoing ? styles.ongoingHeader : styles.completedHeader}>
        {cohort.code}
      </h3>
      <dl>
        <dt>Cohort Name</dt>
        <dd>{cohort.name}</dd>
        <dt>Status</dt>
        <dd>{cohort.status.charAt(0).toUpperCase() + cohort.status.slice(1)}</dd>
        <dt>Trainer</dt>
        <dd>{cohort.trainer}</dd>
        <dt>Duration</dt>
        <dd>{cohort.start} → {cohort.end}</dd>
        <dt>Participants</dt>
        <dd>{cohort.count}</dd>
      </dl>
    </div>
  );
}

export default function CohortStyling() {
  return (
    <div className="exercise-card">
      <h2>Exercise 5 — Cohort Details (CSS Modules)</h2>
      <p className="desc">
        Styling cohort cards using <strong>CohortDetails.module.css</strong>. The <code style={{ color: 'var(--accent-light)', background: 'rgba(124,58,237,0.12)', padding: '2px 6px', borderRadius: '4px' }}>.box</code> class sets width=300px, inline-block,
        10px margin, 10px top/bottom padding, 20px left/right padding, 1px black border, 10px border-radius.
        Cohort code heading is green when status is <strong>ongoing</strong>, blue otherwise.
      </p>
      <div className="flex gap-2 flex-wrap" style={{ marginBottom: 12 }}>
        <span className="tag tag-success">● Ongoing</span>
        <span className="tag tag-cyan">● Completed</span>
      </div>
      <div>
        {cohortData.map(c => <CohortDetail key={c.id} cohort={c} />)}
      </div>
    </div>
  );
}
