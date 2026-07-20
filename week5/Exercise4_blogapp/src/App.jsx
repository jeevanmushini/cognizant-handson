import React from 'react'

function Post({ id, title, body }) {
  return (
    <div style={{ border: '1px solid #ddd', margin: '10px 0', padding: '15px', borderRadius: '4px' }}>
      <h3>{id}. {title}</h3>
      <p>{body}</p>
    </div>
  )
}

class Posts extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      posts: [],
      error: null
    }
  }

  componentDidMount() {
    this.setState({
      posts: [
        { id: 1, title: 'React Basics', body: 'Learn the fundamentals of ReactJS.' },
        { id: 2, title: 'Component Lifecycle', body: 'Understand mounting, updating, and unmounting.' },
        { id: 3, title: 'State and Props', body: 'Manage local data and pass config easily.' }
      ]
    })
  }

  componentDidCatch(error, info) {
    this.setState({ error: 'Something went wrong.' })
  }

  render() {
    if (this.state.error) {
      return <h2>Error: {this.state.error}</h2>
    }

    return (
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
        <h2>Post List</h2>
        {this.state.posts.map(post => (
          <Post key={post.id} id={post.id} title={post.title} body={post.body} />
        ))}
      </div>
    )
  }
}

function App() {
  return <Posts />
}

export default App
