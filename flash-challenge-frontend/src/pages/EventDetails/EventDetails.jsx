import { useParams, useNavigate } from 'react-router-dom';
import styles from './EventDetails.module.css';
import LoginRegistrationButton from '../../components/Buttons/LoginRegistrationButton';
import events from '../../data/events';
import { ArrowRight, ArrowLeft } from 'lucide-react';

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
            <button
                className={styles.backLink}
                onClick={() => navigate('/events')}
            >
                <ArrowLeft className={styles.backIcon} />
                <span>Vissza a versenyekhez</span>
            </button>

            <div className={styles.card}>
                <div className={styles.content}>
                    <div
                        className={styles.image}
                        style={{ backgroundImage: `url(${event.pic})` }}
                        role="img"
                        aria-label={event.picAlt}
                    />

                    <div className={styles.info}>
                        <h1 className={styles.title}>{event.name}</h1>

                        <h3 className={styles.subtitle}>Rövid leírás</h3>
                        <p className={styles.description}>{event.description}</p>

                        <hr className={styles.divider} />

                        <p className={styles.price}>
                            {event.price?.toLocaleString('hu-HU')} Ft
                        </p>
                    </div>
                </div>

                <div className={styles.buttonRow}>
                    <button
                        className={styles.entryButton}
                        onClick={() => navigate(`/events/${event.id}/entry`)}
                    >
                        <span>Nevezés</span>
                        <ArrowRight className={styles.entryIcon} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default EventDetails;