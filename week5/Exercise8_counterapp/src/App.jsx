import React from 'react'

class CountPeople extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      entrycount: 0,
      exitcount: 0
    }
    this.UpdateEntry = this.UpdateEntry.bind(this)
    this.UpdateExit = this.UpdateExit.bind(this)
  }

  UpdateEntry() {
    this.setState(prevState => ({
      entrycount: prevState.entrycount + 1
    }))
  }

  UpdateExit() {
    this.setState(prevState => ({
      exitcount: prevState.exitcount + 1
    }))
  }

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial, sans-serif' }}>
        <h2>Mall Footfall Counter</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '50px', margin: '30px' }}>
          <div>
            <h3>People Entered</h3>
            <p style={{ fontSize: '2rem', margin: '10px 0' }}>{this.state.entrycount}</p>
            <button onClick={this.UpdateEntry} style={{ padding: '10px 20px', fontSize: '1rem', cursor: 'pointer' }}>Login</button>
          </div>
          <div>
            <h3>People Exited</h3>
            <p style={{ fontSize: '2rem', margin: '10px 0' }}>{this.state.exitcount}</p>
            <button onClick={this.UpdateExit} style={{ padding: '10px 20px', fontSize: '1rem', cursor: 'pointer' }}>Exit</button>
          </div>
        </div>
      </div>
    )
  }
}

function App() {
  return <CountPeople />
}

export default App
