import React from 'react'

class Home extends React.Component {
  render() {
    return <h2>Welcome to the Home page of Student Management Portal</h2>
  }
}

class About extends React.Component {
  render() {
    return <h2>Welcome to the About page of the Student Management Portal</h2>
  }
}

class Contact extends React.Component {
  render() {
    return <h2>Welcome to the Contact page of the Student Management Portal</h2>
  }
}

class App extends React.Component {
  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Student Management Portal</h1>
        <Home />
        <About />
        <Contact />
      </div>
    )
  }
}

export default App
