import './Login.css';

function Login() {
  return (
    <div className="login wrap">
      <h2>Bejelentkezés</h2>
      <div className="input-group">
        <input required type="text" name="text" autoComplete="off" className="input" />
        <label className="user-label">Email</label>
      </div>

      <div className="input-group">
        <input required type="text" name="text" autoComplete="off" className="input" />
        <label className="user-label">Jelszó</label>
      </div>
    </div>
  )
}

export default Login;

// TODO: Regisztráció gomb a bejelentkezésnél + bejelentkezés gomb

