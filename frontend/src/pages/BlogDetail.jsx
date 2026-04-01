import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';

export default function BlogDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`https://autoblog-backend-3uek.onrender.com/api/posts/${id}`);
        if (res.ok) {
          const data = await res.json();
          setPost(data.post);
        }
      } catch (error) {
        console.error("Failed to fetch post", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  if (loading) return <div className="text-center mt-12"><div className="skeleton" style={{height: '400px', width: '100%', borderRadius: '1rem'}}></div></div>;
  if (!post) return <div className="text-center mt-12"><h2>Post not found</h2><Link to="/">Go Home</Link></div>;

  const date = new Date(post.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <article className="animate-fade-in">
      <Link to="/" className="btn-icon mb-8" title="Go Back">
        <ArrowLeft size={20} />
      </Link>

      <div className="blog-meta flex gap-4">
        <span className="blog-tag">Trend</span>
        <span className="flex items-center gap-2"><Calendar size={14}/> {date}</span>
        <span className="flex items-center gap-2"><Clock size={14}/> 3 min read</span>
      </div>

      <h1 className="hero-title" style={{fontSize: '3.5rem'}}>{post.title}</h1>
      
      {post.imageUrl && (
        <img src={post.imageUrl} alt={post.title} className="article-hero-image" />
      )}

      {/* Very basic markdown rendering for the demo */}
      <div 
        className="article-content" 
        dangerouslySetInnerHTML={{
          __html: post.content
            .replace(/\n/g, '<br/>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/### (.*?)(<br\/>|$)/g, '<h3>$1</h3>')
            .replace(/> (.*?)(<br\/>|$)/g, '<blockquote>$1</blockquote>')
        }} 
      />
    </article>
  );
}
