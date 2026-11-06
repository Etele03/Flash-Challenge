import './Navbar.css';
import ActionButton from '../Buttons/ActionButton';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className="navbar-wrapper">
      <nav className="navbar">

        {/* Bal oldal: Logó és fő linkek */}
        <div className="navbar-left">
            <div className="navbar-logo">
              {/* Ide jöhet egy igazi SVG vagy kép logó is */}
            <span className="logo-icon">💠</span>
          </div>

          <ul className="navbar-links">
            <li>
              <a href="#developers">
                Developers <span className="chevron">⌄</span>
              </a>
            </li>
            <li>
              <a href="#pricing">
                Pricing <span className="chevron">⌄</span>
              </a>
            </li>
            <li>
              <Link to="/" className="home-page-link">Vissza gomb</Link>
            </li>
            <li>
              <Link to="/events" className="home-page-link">Versenyek</Link>
            </li>
          </ul>
        </div>

        {/* Jobb oldal: Bejelentkezés és gomb */}
        <div className="navbar-right">
          {/*<a href="#signin" className="sign-in-link">Bejelentkezés</a> */}
          <Link to="/login" className="sign-in-link">Sign in</Link>
          <ActionButton title="Regisztráció" />
        </div>

      </nav>

      <Link to="/profile">
        <i className="fa-regular fa-circle-user profile-icon"></i>
      </Link>
    </div>
  );
}

export default Navbar;