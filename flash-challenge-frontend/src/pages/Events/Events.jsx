import './Events.css';
import Checkbox from '../../components/Buttons/Checkbox';
import EventCityFilter from '../../components/Buttons/EventCityFilter';
import EventCard from '../../components/EventCard/EventCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import posztokKep from '../../assets/fogadalmi-templom-szeged.jpg';
import temp from '../../assets/EH2027-posztok.jpg';

function Events() {
    return (
        <div className="events-wrapper">
            <div className="events-container">
                <div className="events-filter-container">
                    <div className="event-filters">
                        <div className="name-filter">

                            <SearchBar/>

                        </div>
                        <hr />
                        <div className="city-filter">
                            <p className="city-filter-title">Városok</p>
                            <div className="city-container">
                                <EventCityFilter label={"Szeged"} />
                                <EventCityFilter label={"Budapest"} />
                                <EventCityFilter label={"Kecskemét"} />
                                <EventCityFilter label={"Paks"} />
                                <EventCityFilter label={"Kékes"} />
                                <EventCityFilter label={"Cegléd"} />
                                <EventCityFilter label={"Pécs"} />
                                <EventCityFilter label={"Debrecen"} />
                                <EventCityFilter label={"Balatonfüred"} />
                            </div>
                        </div>
                        <hr />
                        <div className="distance-filter"></div>
                        <div className="elevation-filter"></div>
                        <div className="date-filter">

                        </div>
                        <div className="active-filter">
                            <Checkbox label={"Aktív verseny"} />
                        </div>

                    </div>
                </div>

                <div className="events-card-container">
                    <div className="event-cards">
                        <EventCard pic={posztokKep} picAlt={"Dóm"} name={"Szeged - Kékes"} distance={230} elevation={983} date={"2027.07.17"} />
                        <EventCard pic={temp} picAlt={"asd"} name={"Elevation Hungary"} distance={230} elevation={983} date={"2027.07.17"} />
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

            <footer>

            </footer>
        </div>
    )

}
export default Events;


// nev kereses
// indulo varos
// tavolsag
// aktiv
