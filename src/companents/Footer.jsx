import { Link } from "react-router-dom";
import logo from "../assets/Imags/SVG.svg";
import twitterIcon from "../assets/Imags/twitter.png";
import githubIcon from "../assets/Imags/git.png";
import linkedinIcon from "../assets/Imags/in.png";


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logo} alt="Blogify logo" />
              <h2>Blogify</h2>
            </div>
            <p className="footer-desc">
              Create, read, and inspire. Discover amazing stories written by
              talented creators from around the world.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/posts">Posts</Link></li>
              <li><Link to="/auth">Login</Link></li>
            </ul>
          </div>

          <div className="footer-connect">
            <h3>Connect</h3>
            <div className="social-icons">
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <img src={twitterIcon} alt="Twitter" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <img src={githubIcon} alt="GitHub" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <img src={linkedinIcon} alt="LinkedIn" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Blogify. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;