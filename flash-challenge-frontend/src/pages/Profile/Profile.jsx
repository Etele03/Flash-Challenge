import { useLayoutEffect, useRef, useState } from 'react';
import styles from './Profile.module.css';
import EventCard from '../../components/EventCard/EventCard';
import ProfileDataForm from './ProfileDataForm';
import events from '../../data/events';
import { ChevronDown } from 'lucide-react';

// Amíg nincs adatbázis, ezek ideiglenes (mock) adatok.
const initialUser = {
  lastName: 'Szabó',
  firstName: 'Etele',
  username: 'etele03',
  email: 'etele@example.com',
  birthDate: '2003-01-01',
  gender: 'ferfi',
  // A regisztrációnál nem kérjük, ezért kezdetben üresek.
  postalCode: '',
  city: '',
  street: '',
  houseNumber: '',
};

// Versenyeim három csoportban. Amíg nincs adatbázis, mindhárom csoportban
// a data első versenye szerepel.
const myEventGroups = [
  { id: 'active', title: 'Aktív versenyeim', events: [events[0]], emptyText: 'Jelenleg nincs aktív versenyed.', collapsible: false },
  { id: 'review', title: 'Ellenőrzés alatt', events: [events[0]], emptyText: 'Nincs ellenőrzésre váró versenyed.', collapsible: true },
  { id: 'completed', title: 'Teljesített versenyeim', events: [events[0]], emptyText: 'Még nem teljesítettél versenyt.', collapsible: true },
];

const tabs = [
  { id: 'data', label: 'Adataim' },
  { id: 'events', label: 'Versenyeim' },
  { id: 'wishlist', label: 'Kívánságlista' },
];

function Profile() {
  const [user, setUser] = useState(initialUser);
  const [activeTab, setActiveTab] = useState('data');
  // Kívánságlista: 
  const [wishlist, setWishlist] = useState([events[0]]);
  // Melyik csoport van összecsukva, pl. { review: true }. Alapból mind nyitva.
   // Melyik csoport van összecsukva. Alapból mindkét összecsukható csoport csukva van.
  const [collapsedGroups, setCollapsedGroups] = useState({ review: true, completed: true });


  const initials = `${user.lastName.charAt(0)}${user.firstName.charAt(0)}`;

  // A menügombok és a csúszó csík DOM elemei.
  const tabRefs = useRef({});
  const indicatorRef = useRef(null);
  const isFirstMove = useRef(true);

  // Az aktív gomb alá mozgatjuk a csíkot: a szélességét és a vízszintes helyét
  // a gombról mérjük, a mozgást a CSS transition animálja.
  useLayoutEffect(() => {
    function moveIndicator() {
      const tab = tabRefs.current[activeTab];
      const indicator = indicatorRef.current;
      if (!tab || !indicator) return;

      // Első betöltéskor ne csússzon be balról, csak jelenjen meg a helyén.
      if (isFirstMove.current) {
        indicator.style.transition = 'none';
      }

      indicator.style.width = `${tab.offsetWidth}px`;
      indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
      indicator.style.top = `${tab.offsetTop + tab.offsetHeight - indicator.offsetHeight}px`;

      if (isFirstMove.current) {
        indicator.getBoundingClientRect(); // a böngésző most rajzolja ki az új helyet
        indicator.style.transition = '';
        isFirstMove.current = false;
      }
    }

    moveIndicator();
    // Ablak átméretezésnél a gombok helye változik, ezért újramérünk.
    window.addEventListener('resize', moveIndicator);
    return () => window.removeEventListener('resize', moveIndicator);
  }, [activeTab]);

  function toggleGroup(id) {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function removeFromWishlist(id) {
    setWishlist((prev) => prev.filter((event) => event.id !== id));
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.nav}>
          <div className={styles.pictureHolder}>
            <div className={styles.picture}>{initials}</div>
          </div>

          <div className={styles.navRight}>
            <div className={styles.upper}>
              <h1 className={styles.title}>
                Üdv {user.lastName} {user.firstName} fiókjában
              </h1>
            </div>

            <div className={styles.bottom}>
              <ul className={styles.links}>
                {tabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      type="button"
                      ref={(el) => { tabRefs.current[tab.id] = el; }}
                      className={`${styles.tabButton} ${activeTab === tab.id ? styles.active : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  </li>
                ))}
                <span ref={indicatorRef} className={styles.indicator} />
              </ul>
            </div>
          </div>
        </div>

        <section className={styles.content}>
          {activeTab === 'data' && (
            <ProfileDataForm user={user} onSave={setUser} />
          )}

          {activeTab === 'events' && (
            myEventGroups.map((group) => {
              const isCollapsed = group.collapsible && collapsedGroups[group.id];

              return (
                <div className={styles.eventSection} key={group.id}>
                  <h2 className={styles.sectionTitle}>
                    {group.collapsible ? (
                      <button
                        type="button"
                        className={styles.groupToggle}
                        onClick={() => toggleGroup(group.id)}
                        aria-expanded={!isCollapsed}
                      >
                        {group.title}
                        <ChevronDown className={`${styles.chevron} ${isCollapsed ? styles.chevronCollapsed : ''}`} />
                      </button>
                    ) : (
                      group.title
                    )}
                  </h2>

                  {/* Összecsukva a kártyák nem jelennek meg. */}
                  {!isCollapsed && (
                    group.events.length === 0 ? (
                      <p className={styles.empty}>{group.emptyText}</p>
                    ) : (
                      <div className={styles.eventGrid}>
                        {group.events.map((event) => (
                          <EventCard key={event.id} {...event} />
                        ))}
                      </div>
                    )
                  )}
                </div>
              );
            })
          )}

          {activeTab === 'wishlist' && (
            <>
              <h2 className={styles.sectionTitle}>Kívánságlista</h2>
              {wishlist.length === 0 ? (
                <p className={styles.empty}>A kívánságlistád üres.</p>
              ) : (
                <div className={styles.eventGrid}>
                  {wishlist.map((event) => (
                    <div className={styles.wishlistItem} key={event.id}>
                      <EventCard {...event} />
                      <button
                        type="button"
                        className={styles.removeButton}
                        onClick={() => removeFromWishlist(event.id)}
                      >
                        Eltávolítás
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default Profile;