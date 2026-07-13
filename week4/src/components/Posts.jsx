import { Component } from 'react';

class Posts extends Component {
  constructor(props) {
    super(props);
    this.state = {
      posts: [],
      loading: true,
      error: null,
    };
  }

  loadPosts() {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => this.setState({ posts: data.slice(0, 12), loading: false }))
      .catch(err => this.setState({ error: err.message, loading: false }));
  }

  componentDidMount() {
    this.loadPosts();
  }

  componentDidCatch(error, info) {
    alert('Component Error: ' + error.message);
  }

  render() {
    const { posts, loading, error } = this.state;

    if (loading) {
      return (
        <div className="exercise-card">
          <h2>Exercise 4 — Blog Posts</h2>
          <div className="alert alert-info">⏳ Loading posts from JSONPlaceholder API...</div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="exercise-card">
          <h2>Exercise 4 — Blog Posts</h2>
          <div className="alert alert-danger">❌ Error: {error}</div>
        </div>
      );
    }

    return (
      <div className="exercise-card">
        <h2>Exercise 4 — Blog Posts (blogapp)</h2>
        <p className="desc">
          Class component <strong>Posts</strong> fetches posts from{' '}
          <code style={{ color: 'var(--accent-light)', background: 'rgba(124,58,237,0.12)', padding: '2px 6px', borderRadius: '4px' }}>
            jsonplaceholder.typicode.com/posts
          </code>{' '}
          using <strong>componentDidMount()</strong> and renders them. Errors are caught by <strong>componentDidCatch()</strong>.
        </p>
        <div className="flex gap-3 items-center" style={{ marginBottom: 20 }}>
          <span className="tag tag-success">✓ componentDidMount fired</span>
          <span className="tag tag-accent">{posts.length} posts loaded</span>
        </div>
        <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
          {posts.map(post => (
            <div key={post.id} className="post-item">
              <h4>#{post.id} — {post.title}</h4>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default Posts;
