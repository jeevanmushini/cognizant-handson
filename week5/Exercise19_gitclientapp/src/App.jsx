import React, { useState } from 'react'
import axios from 'axios'

function GitClient() {
  const [username, setUsername] = useState('')
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchRepos = async (e) => {
    e.preventDefault()
    if (!username.trim()) return
    setLoading(true)
    setError('')
    setRepos([])
    try {
      const response = await axios.get(`https://api.github.com/users/${username}/repos`)
      setRepos(response.data)
    } catch (err) {
      setError('User not found or API error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', fontFamily: 'Arial, sans-serif' }}>
      <h3>GitHub Repository Finder</h3>
      <form onSubmit={fetchRepos} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Enter GitHub Username" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ flexGrow: 1, padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#24292e', color: '#fff', border: 'none', borderRadius: '4px' }}>
          Fetch
        </button>
      </form>

      {loading && <div data-testid="loading-state">Loading repositories...</div>}
      {error && <div data-testid="error-state" style={{ color: 'red' }}>{error}</div>}
      
      <ul data-testid="repo-list">
        {repos.map(repo => (
          <li key={repo.id} data-testid="repo-item">
            {repo.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

function App() {
  return <GitClient />
}

export default App
export { GitClient }
