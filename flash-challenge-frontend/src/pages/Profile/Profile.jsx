import { Link } from 'react-router-dom';
import './Profile.css';

function Profile() {
  return (

    <div className="profile-wrapper">
      <div className="profile-card">
        <div className="profile-nav">
          <div className="profile-picture-holder">
            <div className="profile-picture"></div>
          </div>

          <div className="profile-nav-right">
            <div className="upper">
              <h1 className="profile-h1">Üdv Szabó Etele fiókjában</h1>
            </div>

            <div className="bottom">
              <ul className="profile-links">
                <li>Adataim</li>
                <li>Versenyeim</li>
                <li>Kívánság lista</li>
              </ul>
            </div>

          </div>

        </div>
      </div>






      {/* <div className="table-switch-wrapper">
        <ul className="profile-links">
          <li>Adatok</li>
          <li>Mentett versenyek</li>
          <li>Versenyeim</li>
          <li>Temp 1</li>
          <li>Temp 2</li>
          <li>Temp 3</li>
        </ul>
      </div>

      <div className="profile-data-wrapper">
        
      </div> */}

    </div>
  )
}

export default Profile;