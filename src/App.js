import { useState } from "react";
import './App.css';

import BlogCard from './components/BlogCard';   // ← from components folder
import posts from './data/posts';               // ← from data folder

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-brand">BLOG</div>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </div>

        <button
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* PAGE TITLE */}
      <h1 className="main-title">BLOG</h1>

      {/* BLOG GRID */}
      <div className="container">
        {posts.map((post) => (
          <BlogCard key={post.id} title={post.title} text={post.text} />
        ))}
      </div>

      {/* FOOTER */}
      <footer>
        <p>© 2025 My Blog. All rights reserved.</p>
        <div className="social-links">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" title="Instagram">📸</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" title="Facebook">👤</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" title="LinkedIn">💼</a>
        </div>
      </footer>

    </div>
  );
}

export default App;