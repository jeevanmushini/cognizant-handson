import React, { Component } from 'react'

class Getuser extends Component {
  constructor(props) {
    super(props)
    this.state = {
      user: null,
      loading: true,
      error: null
    }
  }

  async componentDidMount() {
    try {
      const response = await fetch('https://api.randomuser.me/')
      const data = await response.json()
      this.setState({ user: data.results[0], loading: false })
    } catch (err) {
      this.setState({ error: 'Failed to fetch user.', loading: false })
    }
  }

  render() {
    const { user, loading, error } = this.state

    if (loading) return <div style={{ textAlign: 'center', marginTop: '20px' }}>Loading user details...</div>
    if (error) return <div style={{ textAlign: 'center', color: 'red', marginTop: '20px' }}>{error}</div>
    if (!user) return null

    const { name, picture } = user

    return (
      <div style={{ maxWidth: '300px', margin: '40px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', textAlign: 'center', fontFamily: 'Arial, sans-serif', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h2>User Details</h2>
        <img 
          src={picture.large} 
          alt={name.first} 
          style={{ borderRadius: '50%', width: '120px', height: '120px', marginBottom: '15px' }}
        />
        <h3>{name.title} {name.first} {name.last}</h3>
      </div>
    )
  }
}

function App() {
  return <Getuser />
}

export default App
export { Getuser }
