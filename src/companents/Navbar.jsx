import { Link } from "react-router-dom";
import logo from "../assets/Imags/SVG.svg";
import { getToken } from "../api/api";

function Navbar() {
  let isLoggedIn = Boolean(getToken());

  return (
    <div className="navbar">
      <Link to="/" className="logo" style={{ textDecoration: "none" }}>
        <img src={logo} alt="Blogify logo" />
        <h2>Blogify</h2>
      </Link>

      <div className="nav">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/posts">Posts</Link>
          </li>
          <li>
            <Link to={isLoggedIn ? "/admin" : "/auth"}>
              {isLoggedIn ? "Dashboard" : "Login"}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
