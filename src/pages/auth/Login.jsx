import logo from '../../assets/images/Logo.svg'
import loginrasim from '../../assets/images/Login illustration.svg'
import { Link } from 'react-router-dom'
function Login() {
  return (
    <div className="login-div">
      <div className="login-div-1">
        <div className="login-d1-navbar-1">
          <div className="login-d1-navbar-1-logo">
             <img className="img-navbar-logo" src={logo} alt="Logo" />
          </div>
          <div className="login-d1-navbar-1-back">
            <Link className='lohin-home' to={"/Home"}>← Back to Home</Link>

          </div>
         <div className="login-d1-navbar-1-login-from"></div>
        </div>
      </div>
      <div className="login-div-2">
        <div className="login-div-2-div-katta">
          <div className="login-div-2-div-login-rasm">
            <img src={loginrasim} alt="rasim" />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Login
