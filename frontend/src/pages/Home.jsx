import React, { useEffect, useState } from 'react';
import BlogCard from '../components/BlogCard';
import { Sparkles, RefreshCw } from 'lucide-react';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  const fetchPosts = async () => {
    try {
      const res = await fetch('https://autoblog-backend-3uek.onrender.com/api/posts');
      if (res.ok) {
        const data = await res.json();
        setPosts(data.posts);
      }
    } catch (error) {
      console.error("Failed to fetch posts", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const triggerGeneration = async () => {
    setGenerating(true);
    try {
      await fetch('https://autoblog-backend-3uek.onrender.com/api/trigger-generation', { method: 'POST' });
      await fetchPosts();
    } catch (error) {
      console.error("Failed to trigger generation", error);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <header className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="blog-tag"><Sparkles size={12} style={{display: 'inline', marginRight: '4px'}}/> Auto-curated</span>
        </div>
        <h1 className="hero-title">Discover the Future, <br/><span style={{color: 'var(--accent-light)'}}>Written by AI.</span></h1>
        <p className="hero-subtitle">
          Enjoy our constantly updating stream of articles on the latest trends in technology, design, and culture.
        </p>
        
        <button 
          onClick={triggerGeneration} 
          disabled={generating}
          className="btn-primary"
        >
          {generating ? <RefreshCw className="spinner" size={18} /> : <Sparkles size={18} />}
          {generating ? 'Generating New Post...' : 'Force Generate Post'}
        </button>
        <style dangerouslySetInnerHTML={{__html: `
            .spinner { animation: spin 1s linear infinite; }
            @keyframes spin { 100% { transform: rotate(360deg); } }
        `}} />
      </header>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 style={{margin: 0}}>Latest Articles</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-3">
             {[1, 2, 3].map(i => (
               <div key={i} className="glass-card">
                 <div className="skeleton mb-4" style={{height: '200px'}}></div>
                 <div className="skeleton mb-2" style={{height: '24px', width: '80%'}}></div>
                 <div className="skeleton" style={{height: '16px', width: '50%'}}></div>
               </div>
             ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="glass-card text-center py-12">
            <h3 style={{color: 'var(--text-secondary)'}}>No posts yet.</h3>
            <p>Click "Force Generate Post" to create the first one.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3">
            {posts.map((post, index) => (
              <div key={post.id} className={`animate-fade-in animate-delay-${index % 3 + 1}`}>
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
