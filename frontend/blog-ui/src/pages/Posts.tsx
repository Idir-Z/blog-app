import { useEffect, useState } from 'react';
import { getPosts } from '../api/posts';
import { Link } from 'react-router-dom';

export default function Posts() {
  const [posts, setPosts] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getPosts()
      .then(setPosts)
      .catch(() => setError('Failed to load posts'));
  }, []);

  return (
      <div>
          <a href="/profile">Profile</a> |{' '}
<button onClick={() => {
  localStorage.removeItem('token');
  window.location.href = '/login';
}}>
  Logout
</button>
      <h1>Blog Posts</h1>

      <Link to="/create">
        <button>Create Post</button>
      </Link>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {posts.map((post) => (
        <div key={post._id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <small>
            by {post.username} • {new Date(post.createdAt).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
}
