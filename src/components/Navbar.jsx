import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
          </svg>
          <span>Blogify</span>
        </Link>

        <nav className="navbar-links">
          <Link to="/" className="nav-item">
            Home
          </Link>
          <Link to="/posts" className="nav-item">
            Posts
          </Link>
          <Link to="/auth/login" className="nav-login-btn">
            Login
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
