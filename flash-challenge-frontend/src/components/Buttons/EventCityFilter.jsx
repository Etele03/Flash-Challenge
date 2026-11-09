import styles from './EventCityFilter.module.css';

function EventCityFilter({ label }) {
    return (
        <div>
            <button className={styles.button}>{label}</button>
        </div>
    )
}
export default EventCityFilter;