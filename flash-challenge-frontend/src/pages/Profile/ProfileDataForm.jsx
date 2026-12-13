import { useState } from 'react';
import styles from './Profile.module.css';
import LoginRegistrationButton from '../../components/Buttons/LoginRegistrationButton';

const personalFields = [
    { name: 'lastName', label: 'Családnév', type: 'text' },
    { name: 'firstName', label: 'Keresztnév', type: 'text' },
    { name: 'username', label: 'Felhasználónév', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'birthDate', label: 'Születési dátum', type: 'date' },
];

// A regisztrációnál nem kérjük, ezért kezdetben üresek.
const addressFields = [
    { name: 'postalCode', label: 'Irányítószám', type: 'text' },
    { name: 'city', label: 'Város', type: 'text' },
    { name: 'street', label: 'Utca', type: 'text' },
    { name: 'houseNumber', label: 'Házszám', type: 'text' },
];

const passwordFields = [
    { name: 'newPassword', label: 'Új jelszó', type: 'password' },
    { name: 'newPasswordAgain', label: 'Új jelszó újra', type: 'password' },
];

const genderOptions = [
    { value: 'ferfi', label: 'Férfi' },
    { value: 'no', label: 'Nő' },
    { value: 'egyeb', label: 'Nem szeretném megadni' },
];

const emptyPasswords = { newPassword: '', newPasswordAgain: '' };

function ProfileDataForm({ user, onSave }) {
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState(user);
    // A jelszót külön tartjuk, mert nem része a megjelenített felhasználói adatoknak.
    const [passwords, setPasswords] = useState(emptyPasswords);
    const [error, setError] = useState('');

    // Szerkesztés közben a piszkozatot mutatjuk, egyébként a mentett adatot.
    const values = isEditing ? form : user;

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    function handlePasswordChange(e) {
        const { name, value } = e.target;
        setPasswords((prev) => ({ ...prev, [name]: value }));
    }

    function handleEdit() {
        setForm(user);
        setPasswords(emptyPasswords);
        setError('');
        setIsEditing(true);
    }

    function handleCancel() {
        setForm(user);
        setPasswords(emptyPasswords);
        setError('');
        setIsEditing(false);
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!form.lastName.trim() || !form.firstName.trim() || !form.username.trim()) {
            setError('A név és a felhasználónév nem lehet üres.');
            return;
        }

        if (!form.email.includes('@')) {
            setError('Adj meg egy érvényes email címet.');
            return;
        }

        // Az irányítószám nem kötelező, de ha megadja, 4 számjegy legyen.
        if (form.postalCode && !/^\d{4}$/.test(form.postalCode)) {
            setError('Az irányítószám 4 számjegyből áll.');
            return;
        }

        // Üres jelszómező = a jelszó nem változik.
        if (passwords.newPassword || passwords.newPasswordAgain) {
            if (passwords.newPassword.length < 8) {
                setError('Az új jelszó legalább 8 karakter legyen.');
                return;
            }
            if (passwords.newPassword !== passwords.newPasswordAgain) {
                setError('A két jelszó nem egyezik.');
                return;
            }
        }

        // TODO: ide jön majd a fetch a backend felé (a jelszót is itt kell elküldeni)
        onSave(form);
        setPasswords(emptyPasswords);
        setIsEditing(false);
    }

    function renderInput(field, value, onChange) {
        return (
            <div className={styles.field} key={field.name}>
                <label className={styles.label} htmlFor={field.name}>{field.label}</label>
                <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    value={value}
                    onChange={onChange}
                    disabled={!isEditing}
                    placeholder={isEditing ? '' : 'Nincs megadva'}
                    autoComplete={field.type === 'password' ? 'new-password' : 'off'}
                    className={styles.input}
                />
            </div>
        );
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.columns}>
                {/* Bal oszlop: személyes adatok */}
                <div>
                    <h2 className={styles.formTitle}>Személyes adatok</h2>

                    <div className={styles.fieldGrid}>
                        {personalFields.map((field) => renderInput(field, values[field.name], handleChange))}

                        <div className={styles.field}>
                            <label className={styles.label} htmlFor="gender">Nem</label>
                            <select
                                id="gender"
                                name="gender"
                                value={values.gender}
                                onChange={handleChange}
                                disabled={!isEditing}
                                className={styles.input}
                            >
                                {genderOptions.map((option) => (
                                    <option key={option.value} value={option.value}>{option.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Jobb oszlop: lakcím, alatta szerkesztéskor a jelszó */}
                <div>
                    <h2 className={styles.formTitle}>Lakcím</h2>

                    <div className={styles.fieldGrid}>
                        {addressFields.map((field) => renderInput(field, values[field.name], handleChange))}
                    </div>

                    {/* Jelszót csak szerkesztés közben lehet megadni. */}
                    {isEditing && (
                        <>
                            <h2 className={styles.formSubtitle}>Jelszó módosítása</h2>
                            <p className={styles.hint}>Ha nem szeretnéd megváltoztatni, hagyd üresen.</p>

                            <div className={styles.fieldGrid}>
                                {passwordFields.map((field) => renderInput(field, passwords[field.name], handlePasswordChange))}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <div className={styles.buttonRow}>
                {isEditing ? (
                    <>
                        <LoginRegistrationButton key="cancel" type="button" title="Mégse" onClick={handleCancel} />
                        <LoginRegistrationButton key="save" type="submit" title="Mentés" />
                    </>
                ) : (
                    <LoginRegistrationButton key="edit" type="button" title="Adatok szerkesztése" onClick={handleEdit} />
                )}
            </div>
        </form>
    );
}

export default ProfileDataForm;