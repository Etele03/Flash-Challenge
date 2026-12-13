import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import styles from './EventEntry.module.css';
import '../Login-Register/Login-Registration.css';
import LoginRegistrationButton from '../../components/Buttons/LoginRegistrationButton';
import Checkbox from '../../components/Buttons/Checkbox';
import events from '../../data/events';

const emptyForm = {
    lastName: '',
    firstName: '',
    email: '',
    phone: '',
    birthDate: '',
    gender: '',
    acceptRules: false,
    acceptHealth: false,
};

function EventEntry() {
    const { id } = useParams();
    const navigate = useNavigate();
    const event = events.find((e) => e.id === Number(id));

    // A hookok mindig a korai return ELŐTT legyenek!
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState('');
    const [submitted, setSubmitted] = useState(false);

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

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    }

    function handleSubmit(e) {
        e.preventDefault(); // ne töltse újra az oldalt

        if (!form.acceptRules || !form.acceptHealth) {
            setError('A nevezéshez el kell fogadnod a versenyszabályzatot és az egészségügyi nyilatkozatot.');
            return;
        }

        setError('');
        // TODO: ide jön majd a backend hívás, pl. fetch('/api/entries', { method: 'POST', ... })
        console.log('Nevezés:', { eventId: event.id, ...form });
        setSubmitted(true);
    }

    if (submitted) {
        return (
            <div className={styles.wrapper}>
                <div className={`${styles.card} ${styles.success}`}>
                    <h1 className={styles.title}>Sikeres nevezés! 🎉</h1>
                    <p>
                        Köszönjük, {form.firstName}! A(z) <strong>{event.name}</strong> versenyre
                        leadott nevezésedet rögzítettük. A visszaigazolást a(z) {form.email} címre küldjük.
                    </p>
                    <div className="Button-Wrapper">
                        <LoginRegistrationButton
                            title="Vissza a versenyekhez"
                            onClick={() => navigate('/events')}
                        />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.wrapper}>
            <button className={styles.backLink} onClick={() => navigate(`/events/${event.id}`)}>
                <ArrowLeft className={styles.backIcon} />
                <span>Vissza a verseny oldalára</span>
            </button>

            <div className={styles.layout}>
                <form className={`${styles.card} ${styles.form}`} onSubmit={handleSubmit}>
                    <h1 className={styles.title}>Nevezés</h1>

                    <h3 className={styles.sectionTitle}>Személyes adatok</h3>
                    <div className="input-wrapper">
                        <div className="input-group">
                            <input required type="text" name="lastName" value={form.lastName} onChange={handleChange} autoComplete="off" className="login-input" />
                            <label className="user-label">Családnév</label>
                        </div>
                        <div className="input-group">
                            <input required type="text" name="firstName" value={form.firstName} onChange={handleChange} autoComplete="off" className="login-input" />
                            <label className="user-label">Keresztnév</label>
                        </div>
                        <div className="input-group">
                            <input required type="text" name="email" value={form.email} onChange={handleChange} autoComplete="off" className="login-input" />
                            <label className="user-label">Email</label>
                        </div>
                        <div className="input-group">
                            <input required type="tel" name="phone" value={form.phone} onChange={handleChange} autoComplete="off" className="login-input" />
                            <label className="user-label">Telefonszám</label>
                        </div>
                        <div className="input-group">
                            <input required type="date" name="birthDate" value={form.birthDate} onChange={handleChange} className="login-input" min="1900-01-01" max="2026-12-31" />
                            <label className="user-label">Születési dátum</label>
                        </div>
                        <div className="input-group">
                            <select required name="gender" value={form.gender} onChange={handleChange} className="login-input">
                                <option value="" disabled hidden></option>
                                <option value="ferfi">Férfi</option>
                                <option value="no">Nő</option>
                                <option value="egyeb">Nem szeretném megadni</option>
                            </select>
                            <label className="user-label">Nem</label>
                        </div>
                    </div>

                    <div className={styles.checkboxes}>
                        <Checkbox
                            name="acceptRules"
                            label="Elfogadom a versenyszabályzatot"
                            checked={form.acceptRules}
                            onChange={handleChange}
                        />
                        <Checkbox
                            name="acceptHealth"
                            label="Kijelentem, hogy egészségi állapotom alkalmas a versenyen való részvételre"
                            checked={form.acceptHealth}
                            onChange={handleChange}
                        />
                    </div>

                    {error && <p className={styles.error}>{error}</p>}

                    <div className="Button-Wrapper">
                        <LoginRegistrationButton title="Nevezés leadása" />
                    </div>
                </form>

                <aside className={`${styles.card} ${styles.summary}`}>
                    <div
                        className={styles.summaryImage}
                        style={{ backgroundImage: `url(${event.pic})` }}
                        role="img"
                        aria-label={event.picAlt}
                    />
                    <h2 className={styles.summaryTitle}>{event.name}</h2>

                    <p className={styles.summaryRow}><span className={styles.summaryLabel}>Dátum</span><span>{event.date}</span></p>
                    <p className={styles.summaryRow}><span className={styles.summaryLabel}>Táv</span><span>{event.distance} km</span></p>
                    <p className={styles.summaryRow}><span className={styles.summaryLabel}>Szintemelkedés</span><span>{event.elevation} m</span></p>

                    <hr className={styles.divider} />

                    <p className={styles.summaryRow}>
                        <span className={styles.summaryLabel}>Nevezési díj</span>
                        <span className={styles.price}>{event.price?.toLocaleString('hu-HU')} Ft</span>
                    </p>
                </aside>
            </div>
        </div>
    );
}

export default EventEntry;