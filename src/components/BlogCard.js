// the card component 
function BlogCard({ title, text }) {
  return (
    <div className="card">

      {/* Image placeholder */}
      <div className="card-image">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="60"
          height="60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#b0b8c1"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      </div>

      {/* Card text */}
      <div className="card-content">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>

    </div>
  );
}

export default BlogCard;