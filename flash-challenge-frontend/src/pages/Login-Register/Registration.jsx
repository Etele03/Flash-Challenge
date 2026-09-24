import './Login-Registration.css';
import LoginRegistrationButton from "../../components/Buttons/LoginRegistrationButton";

function Registration() {
  return (
    <div className="register">
      <h2>Regisztráció</h2>

      <div className="input-wrapper">

        <div className="input-group">
          <input required type="text" name="text" autoComplete="off" className="input" />
          <label className="user-label">Csaladnév</label>
        </div>

        <div className="input-group">
          <input required type="text" name="text" autoComplete="off" className="input" />
          <label className="user-label">Keresztnév</label>
        </div>

        <div className="input-group">
          <input required type="text" name="text" autoComplete="off" className="input" />
          <label className="user-label">Felhasználó név</label>
        </div>


        <div className="input-group">
          <input required type="text" name="text" autoComplete="off" className="input" />
          <label className="user-label">Email</label>
        </div>

        <div className="input-group">
          <input required type="password" name="text" autoComplete="off" className="input" />
          <label className="user-label">Jelszó</label>
        </div>

        <div className="input-group">
          <input required type="password" name="text" autoComplete="off" className="input" />
          <label className="user-label">Jelszó újra</label>
        </div>

        <div className="input-group">
          <input required type="text" name="text" autoComplete="off" className="input" />
          <label className="user-label">Születési dátum</label>
        </div>

        <div className="input-group">
          <input required type="text" name="text" autoComplete="off" className="input" />
          <label className="user-label">Nem</label>
        </div>

      </div>

      <div className="Button-Wrapper">
        <LoginRegistrationButton title = "Fiók létrehozása"/>
      </div>
      <div className="Registration-Link-Wrapper">
        <p>Nincs még fiókod?</p>
      </div>

    </div>
  )
}

export default Registration;

// TODO: Regisztráció gomb a bejelentkezésnél + bejelentkezés gomb

