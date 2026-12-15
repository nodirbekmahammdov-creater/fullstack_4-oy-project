import logo from '../assets/images/Logo.svg'
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <div>
      <div className="Navbar-katta">
        <div className="nav-img">
          <img className="img-navbar-logo" src={logo} alt="Logo" />

        </div>
        

        <div className="link-div-nav">
          <Link className='Navbar-link home' to={"/Home"}>Home</Link>
          <Link className='Navbar-link posts' to={"/Posts"}>Posts</Link>
          <Link className='Navbar-link login' to={"/Login"}>Login</Link>
        </div>
        
      </div>
    </div>
  )
}

export default Navbar