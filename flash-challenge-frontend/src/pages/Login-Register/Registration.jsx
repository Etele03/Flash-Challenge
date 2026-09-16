import './Login-Registration.css';
import LoginRegistrationButton from "../../components/Buttons/LoginRegistrationButton";

function Registration() {
  return (
    <div className="login wrap">
      <h2>Regisztráció</h2>
      <div className="input-group">
        <input required type="text" name="text" autoComplete="off" className="input" />
        <label className="user-label">Email</label>
      </div>

      <div className="input-group">
        <input required type="text" name="text" autoComplete="off" className="input" />
        <label className="user-label">Jelszó</label>
      </div>

      <div className="Button-Wrapper">
        <LoginRegistrationButton />
      </div>
      <div className="Registration-Link-Wrapper">
        <p>Nincs még fiókod?</p>
      </div>

    </div>
  )
}

export default Registration;

// TODO: Regisztráció gomb a bejelentkezésnél + bejelentkezés gomb

