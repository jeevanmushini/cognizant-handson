import { useState } from 'react';

const books = [
  { title: 'Clean Code', author: 'Robert C. Martin', rating: 4.8, genre: 'Technology', available: true },
  { title: 'Atomic Habits', author: 'James Clear', rating: 4.9, genre: 'Self-Help', available: false },
  { title: 'The Pragmatic Programmer', author: 'Hunt & Thomas', rating: 4.7, genre: 'Technology', available: true },
];

const blogs = [
  { title: 'Understanding React Hooks', author: 'Dan Abramov', date: '2024-03-10', likes: 1240, published: true },
  { title: 'Advanced TypeScript Patterns', author: 'Kent C. Dodds', date: '2024-02-22', likes: 987, published: false },
  { title: 'CSS Grid vs Flexbox', author: 'Rachel Andrew', date: '2024-01-15', likes: 2105, published: true },
];

const courses = [
  { name: 'React JS Full Course', level: 'Intermediate', enrolled: 8432, status: 'active' },
  { name: 'Spring Boot Microservices', level: 'Advanced', enrolled: 5120, status: 'inactive' },
  { name: 'Python for Data Science', level: 'Beginner', enrolled: 12300, status: 'active' },
];

function BookDetails() {
  const [filter, setFilter] = useState('all');
  const shown = filter === 'all' ? books : books.filter(b => b.available === (filter === 'available'));
  return (
    <div className="blog-section">
      <h3>📚 Book Details</h3>
      <div className="flex gap-2 flex-wrap" style={{ marginBottom: 12 }}>
        {['all', 'available', 'unavailable'].map(f => (
          <button key={f} className={`btn ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter(f)} style={{ padding: '4px 12px', fontSize: '0.78rem' }}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      {shown.map((book, i) => (
        <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="flex items-center gap-3">
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.88rem' }}>{book.title}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{book.author} · {book.genre}</p>
            </div>
            <span style={{ color: 'var(--warning)', fontWeight: 700, fontSize: '0.85rem' }}>★ {book.rating}</span>
            {book.available
              ? <span className="tag tag-success">Available</span>
              : <span className="tag tag-warning">Checked Out</span>
            }
          </div>
        </div>
      ))}
    </div>
  );
}

function BlogDetails() {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? blogs : blogs.filter(b => b.published);
  return (
    <div className="blog-section">
      <h3>✍️ Blog Details</h3>
      <div className="flex gap-2 items-center" style={{ marginBottom: 12 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', fontSize: '0.82rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={showAll} onChange={e => setShowAll(e.target.checked)}
            style={{ accentColor: 'var(--accent)', cursor: 'pointer' }} />
          Show unpublished drafts
        </label>
      </div>
      {shown.map((blog, i) => (
        <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="flex items-center gap-3">
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.88rem' }}>{blog.title}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{blog.author} · {blog.date}</p>
            </div>
            <span style={{ color: 'var(--accent2)', fontSize: '0.82rem' }}>❤ {blog.likes}</span>
            {blog.published
              ? <span className="tag tag-success">Published</span>
              : <span className="tag tag-warning">Draft</span>
            }
          </div>
        </div>
      ))}
    </div>
  );
}

function CourseDetails() {
  const [levelFilter, setLevelFilter] = useState('all');
  const levels = ['all', 'Beginner', 'Intermediate', 'Advanced'];
  const shown = levelFilter === 'all' ? courses : courses.filter(c => c.level === levelFilter);
  return (
    <div className="blog-section">
      <h3>🎓 Course Details</h3>
      <div className="flex gap-2 flex-wrap" style={{ marginBottom: 12 }}>
        {levels.map(l => (
          <button key={l} className={`btn ${levelFilter === l ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setLevelFilter(l)} style={{ padding: '4px 12px', fontSize: '0.78rem' }}>
            {l}
          </button>
        ))}
      </div>
      {shown.map((course, i) => (
        <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="flex items-center gap-3">
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.88rem' }}>{course.name}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{course.level} · {course.enrolled.toLocaleString()} enrolled</p>
            </div>
            {course.status === 'active'
              ? <span className="tag tag-success">Active</span>
              : <span className="tag tag-warning">Inactive</span>
            }
          </div>
        </div>
      ))}
      {shown.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No courses found.</p>}
    </div>
  );
}

export default function BloggerApp() {
  const [section, setSection] = useState('all');

  return (
    <div className="exercise-card">
      <h2>Exercise 13 — Blogger App</h2>
      <p className="desc">
        Three content sections: <strong>Book Details</strong>, <strong>Blog Details</strong>, and <strong>Course Details</strong>,
        each with its own conditional rendering logic to filter and display content.
      </p>
      <div className="flex gap-3 flex-wrap" style={{ marginBottom: 24 }}>
        {[['all', 'All Sections'], ['books', '📚 Books'], ['blogs', '✍️ Blogs'], ['courses', '🎓 Courses']].map(([key, label]) => (
          <button key={key} className={`btn ${section === key ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSection(key)}>
            {label}
          </button>
        ))}
      </div>
      {(section === 'all' || section === 'books') && <BookDetails />}
      {(section === 'all' || section === 'blogs') && <BlogDetails />}
      {(section === 'all' || section === 'courses') && <CourseDetails />}
    </div>
  );
}
