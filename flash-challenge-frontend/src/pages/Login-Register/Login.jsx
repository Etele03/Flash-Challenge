import './Login-Registration.css';
import LoginRegistrationButton from "../../components/Buttons/LoginRegistrationButton";
import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="login wrap">
      <h2>Bejelentkezés</h2>
      <div className="input-group">
        <input required type="text" name="email" autoComplete="off" className="login-input" />
        <label className="user-label">Email</label>
      </div>

      <div className="input-group">
        <input required type="password" name="password" autoComplete="off" className="login-input" />
        <label className="user-label">Jelszó</label>
      </div>

      <div className="Button-Wrapper">
        <LoginRegistrationButton title = "Bejelentkezés"/>
      </div>
      <div className="Registration-Link-Wrapper">
        <p>Nincs még fiókod? <Link to="/registration" className="registration-in-link">Regisztrálj itt!</Link></p>
      </div>

    </div>
  )
}

export default Login;

// TODO: Hiba kezelés kell megoldalni az email és jelszónál.

