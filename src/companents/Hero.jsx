import { Link } from "react-router-dom";
import heroImg from "../assets/Imags/hero.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Create, Read, <br />
            <span>Inspire.</span>
          </h1>
          <p className="hero-desc">
            Discover stories written by amazing people. Share your knowledge and
            inspire others with your unique perspective.
          </p>
          <div className="hero-buttons">
            <Link to="/posts" className="btn-primary">
              Explore Posts <span>→</span>
            </Link>
            <Link to="/auth" className="btn-secondary">
              Get Started
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImg} alt="Blogify illustration" />
        </div>
      </div>
    </section>
  );
}

export default Hero;