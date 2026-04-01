import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';

export default function BlogCard({ post }) {
  const date = new Date(post.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  // Extract a short excerpt
  const excerpt = post.content.replace(/[#*]/g, '').substring(0, 100) + '...';

  return (
    <Link to={`/post/${post.id}`} style={{ textDecoration: 'none' }}>
      <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div className="image-container">
          <img src={post.imageUrl || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000'} alt={post.title} className="blog-card-image" />
        </div>
        
        <div className="blog-meta">
          <span>{date}</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Clock size={12}/> 3 min read</span>
        </div>
        
        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', lineHeight: '1.3' }}>
          {post.title}
        </h3>
        
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', flexGrow: 1, marginBottom: '1.5rem' }}>
          {excerpt}
        </p>
        
        <div className="flex items-center gap-2 mt-auto" style={{ color: 'var(--accent-light)', fontWeight: 600, fontSize: '0.9rem' }}>
          Read Article <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );
}
