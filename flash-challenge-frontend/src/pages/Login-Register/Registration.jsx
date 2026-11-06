import './Login-Registration.css';
import LoginRegistrationButton from "../../components/Buttons/LoginRegistrationButton";

function Registration() {
  return (
    <div className="register">
      <h2>Regisztráció</h2>

      <div className="input-wrapper">

        <div className="input-group">
          <input required type="text" name="text" autoComplete="off" className="login-input" />
          <label className="user-label">Csaladnév</label>
        </div>

        <div className="input-group">
          <input required type="text" name="text" autoComplete="off" className="login-input" />
          <label className="user-label">Keresztnév</label>
        </div>

        <div className="input-group">
          <input required type="text" name="text" autoComplete="off" className="login-input" />
          <label className="user-label">Felhasználó név</label>
        </div>


        <div className="input-group">
          <input required type="text" name="text" autoComplete="off" className="login-input" />
          <label className="user-label">Email</label>
        </div>

        <div className="input-group">
          <input required type="password" name="text" autoComplete="off" className="login-input" />
          <label className="user-label">Jelszó</label>
        </div>

        <div className="input-group">
          <input required type="password" name="text" autoComplete="off" className="login-input" />
          <label className="user-label">Jelszó újra</label>
        </div>

        <div className="input-group">
          <input required type="date" name="text" autoComplete="off" className="login-input" min="1900-01-01" max="2026-12-31" />
          <label className="user-label">Születési dátum</label>
        </div>

        <div className="input-group">
          <select required type="text" defaultValue="" name="text" autoComplete="off" className="login-input">
            <option value="" disabled hidden></option>
            <option value="ferfi">Férfi</option>
            <option value="no">Nő</option>
            <option value="egyeb">Nem szeretném megadni</option>
          </select>


          <label className="user-label">Nem</label>
        </div>

      </div>

      <div className="Button-Wrapper">
        <LoginRegistrationButton title="Fiók létrehozása" />
      </div>
    </div>
  )
}

export default Registration;

// TODO: Date melleti naptar ikont megcsinalni szebbre

