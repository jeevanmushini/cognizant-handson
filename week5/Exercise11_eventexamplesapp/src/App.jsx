import React from 'react'

class Counter extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      count: 0
    }
  }

  sayHello = () => {
    alert('Hello! Welcome to the counter application.')
  }

  increment = () => {
    this.setState(prevState => ({ count: prevState.count + 1 }))
    this.sayHello()
  }

  decrement = () => {
    this.setState(prevState => ({ count: prevState.count - 1 }))
  }

  sayWelcome = (name) => {
    alert(`Welcome ${name} to Event Examples App!`)
  }

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '30px', fontFamily: 'sans-serif' }}>
        <h2>Event Handlers Counter</h2>
        <h3>Count: {this.state.count}</h3>
        <button onClick={this.increment} style={{ margin: '5px', padding: '10px 20px', fontSize: '1rem' }}>Increment</button>
        <button onClick={this.decrement} style={{ margin: '5px', padding: '10px 20px', fontSize: '1rem' }}>Decrement</button>
        <div style={{ marginTop: '20px' }}>
          <button onClick={() => this.sayWelcome('User')} style={{ padding: '10px 20px', fontSize: '1rem' }}>Say Welcome</button>
        </div>
      </div>
    )
  }
}

function App() {
  return <Counter />
}

export default App
