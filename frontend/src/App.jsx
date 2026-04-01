import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import BlogDetail from './pages/BlogDetail';

function App() {
  return (
    <Router>
      <div className="bg-gradient-glow"></div>
      <div className="bg-gradient-glow-2"></div>
      
      <div className="container">
        <nav className="navbar">
          <Link to="/" className="brand">Auto<span>Blog</span></Link>
          <div className="nav-links">
            <Link to="/">Home</Link>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<BlogDetail />} />
          </Routes>
        </main>
        
        <footer className="mt-12 mb-8 text-center" style={{ color: 'var(--text-muted)' }}>
          <p>© 2026 AutoBlog. Generated with Intelligence.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
