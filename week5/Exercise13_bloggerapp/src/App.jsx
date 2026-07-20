import React from 'react'

function BookDetails() {
  const books = [
    { id: 1, title: 'React Handbook', author: 'Dan Abramov' },
    { id: 2, title: 'JavaScript Ninja', author: 'John Resig' }
  ]
  return (
    <div style={{ padding: '10px', border: '1px solid #ccc', margin: '10px' }}>
      <h4>Book Details</h4>
      {books.map(b => <p key={b.id}><strong>{b.title}</strong> by {b.author}</p>)}
    </div>
  )
}

function BlogDetails() {
  const blogs = [
    { id: 1, title: 'Why Context API is great', summary: 'A quick overview of React state context management.' },
    { id: 2, title: 'Mastering Vite', summary: 'Why Vite is faster than create-react-app.' }
  ]
  return (
    <div style={{ padding: '10px', border: '1px solid #ccc', margin: '10px' }}>
      <h4>Blog Details</h4>
      {blogs.map(b => <p key={b.id}><strong>{b.title}</strong>: {b.summary}</p>)}
    </div>
  )
}

function CourseDetails() {
  const courses = [
    { id: 1, name: 'React Native FSE', duration: '4 Weeks' },
    { id: 2, name: 'Spring Boot Microservices', duration: '6 Weeks' }
  ]
  return (
    <div style={{ padding: '10px', border: '1px solid #ccc', margin: '10px' }}>
      <h4>Course Details</h4>
      {courses.map(c => <p key={c.id}><strong>{c.name}</strong> - Duration: {c.duration}</p>)}
    </div>
  )
}

class App extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      view: 'books'
    }
  }

  render() {
    return (
      <div style={{ fontFamily: 'Segoe UI, sans-serif', padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center' }}>Blogger Application Dashboard</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
          <button onClick={() => this.setState({ view: 'books' })} style={{ padding: '8px 16px' }}>Show Books</button>
          <button onClick={() => this.setState({ view: 'blogs' })} style={{ padding: '8px 16px' }}>Show Blogs</button>
          <button onClick={() => this.setState({ view: 'courses' })} style={{ padding: '8px 16px' }}>Show Courses</button>
        </div>
        <div>
          {this.state.view === 'books' && <BookDetails />}
          {this.state.view === 'blogs' && <BlogDetails />}
          {this.state.view === 'courses' && <CourseDetails />}
        </div>
      </div>
    )
  }
}

export default App
