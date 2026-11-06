import './Events.css';
import Checkbox from '../../components/Buttons/Checkbox';
import RatingStars from '../../components/Rating/RatingStars';
import EventCard from '../../components/EventCard/EventCard';
import posztokKep from '../../assets/fogadalmi-templom-szeged.jpg';
import temp from '../../assets/EH2027-posztok.jpg';

function Events() {
    return (
        <div className="events-wrapper">
            <div className="events-container">
                <div className="events-filter-container">
                    <div className="event-filters">
                        <div className="name-filter">
                            <svg className="event-name-srch-icon" aria-hidden="true" viewBox="0 0 24 24"><g><path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"></path></g>
                            </svg>
                            <input placeholder="Search" type="search" className="event-name-input"></input>
                        </div>
                        <div className="start-city-filter"></div>
                        <div className="distance-filter"></div>
                        <div className="elevation-filter"></div>
                        <div className="date-filter">

                        </div>
                        <div className="rating-filter">
                            <RatingStars />
                        </div>
                        <div className="active-filter">
                            <Checkbox label={"Aktív verseny"} />
                        </div>

                    </div>
                </div>

                <div className="events-card-container">
                    <div className="event-cards">
                        <EventCard pic={posztokKep} picAlt={"Dóm"} name={"Szeged - Kékes"} distance={230} elevation={983} date={"2027.07.17"}/>
                        <EventCard pic={temp} picAlt={"asd"} name={"Elevation Hungary"} distance={230} elevation={983} date={"2027.07.17"}/>
                        <EventCard pic={posztokKep} />
                        <EventCard pic={posztokKep} />
                        <EventCard pic={temp} />
                        <EventCard pic={posztokKep} />
                        <EventCard pic={posztokKep} />
                        <EventCard pic={temp} />
                        <EventCard pic={posztokKep} />
                        <EventCard pic={posztokKep} />
                        <EventCard pic={temp} />
                        <EventCard pic={posztokKep} />

                    </div>
                </div>
            </div>
        </div>
    )

}
export default Events;


// nev kereses
// indulo varos
// tavolsag 
// értékelés
// aktiv
