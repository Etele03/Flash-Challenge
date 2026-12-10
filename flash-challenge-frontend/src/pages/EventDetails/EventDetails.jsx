import { useParams, useNavigate } from 'react-router-dom';
import { Mountain, Road } from 'lucide-react';
import styles from './EventDetails.module.css';
import LoginRegistrationButton from '../../components/Buttons/LoginRegistrationButton';
import events from '../../data/events';

function EventDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const event = events.find((e) => e.id === Number(id));

    if (!event) {
        return (
            <div className={styles.notFound}>
                <h2>A verseny nem található.</h2>
                <LoginRegistrationButton
                    title="Vissza a versenyekhez"
                    onClick={() => navigate('/events')}
                />
            </div>
        );
    }

    return (
        <div className={styles.wrapper}>
            <div className={styles.container}>
                <div
                    className={styles.hero}
                    style={{ backgroundImage: `url(${event.pic})` }}
                >
                    <div className={styles.heroText}>
                        <h1 className={styles.title}>{event.name}</h1>
                        <p className={styles.date}>{event.date}</p>
                    </div>
                </div>

                <div className={styles.stats}>
                    <div className={styles.metricsRow}>
                        <div className={styles.metric}>
                            <Road className={styles.icon} />
                            <span className={styles.metricValue}>{event.distance} km</span>
                            <span className={styles.metricLabel}>Táv</span>
                        </div>
                        <div className={styles.metric}>
                            <Mountain className={styles.icon} />
                            <span className={styles.metricValue}>{event.elevation} m</span>
                            <span className={styles.metricLabel}>Szintemelkedés</span>
                        </div>
                    </div>

                    <LoginRegistrationButton
                        title="Vissza a versenyekhez"
                        onClick={() => navigate('/events')}
                    />
                </div>
            </div>
        </div>
    );
}

export default EventDetails;