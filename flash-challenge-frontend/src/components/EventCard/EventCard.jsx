import styles from './EventCard.module.css';
import LoginRegistrationButton from "../../components/Buttons/LoginRegistrationButton";
import { Mountain, Road } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
function EventCard({ id, pic, picAlt, name, distance, elevation, date }) {
    const navigate = useNavigate();

    return (
        <article className={styles.card}>
            <div className={styles.imageContainer}>
                <img src={pic} alt={picAlt} />
            </div>
            
            <div className={styles.cardStats}>
                <div className={styles.header}>
                    <h2 className={styles.title}>{name}</h2>
                    <p className={styles.date}>{date}</p>
                </div>

                <div className={styles.metricsRow}>
                    <div className={styles.metric}>
                        <Road className={styles.icon} />
                        <span>{distance} km</span>
                    </div>
                    <div className={styles.metric}>
                        <Mountain className={styles.icon} />
                        <span>{elevation} m</span>
                    </div>
                </div>

                <div className={styles.buttonContainer}>
                    <LoginRegistrationButton
                        title="További információ"
                        onClick={() => navigate(`/events/${id}`)}
                    />
                </div>
            </div>
        </article>
    )
}
export default EventCard;