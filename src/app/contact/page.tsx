import Header from '../components/Header';
import styles from './page.module.css';

export default function Contact() {
    return (
        <main className={styles.main}>
            <Header />

            <div className={styles.container}>
                <div className={styles.contentWrapper}>
                    <div className={styles.infoColumn}>
                        <h1 className={styles.title}>Contacto</h1>

                        <div className={styles.infoBlock}>
                            <h3 className={styles.label}>Dirección</h3>
                            <p className={styles.value}>
                                Calle de la Cultura, 10<br />
                                28001 Madrid, España
                            </p>
                        </div>

                        <div className={styles.infoBlock}>
                            <h3 className={styles.label}>Contacto General</h3>
                            <p className={styles.value}>info@teatrodramatico.es</p>
                            <p className={styles.value}>+34 912 345 678</p>
                        </div>

                        <div className={styles.infoBlock}>
                            <h3 className={styles.label}>Horario de Taquilla</h3>
                            <p className={styles.value}>Lunes a Viernes: 10:00 - 14:00 | 17:00 - 20:00</p>
                            <p className={styles.value}>Sábados: 17:00 - 20:00</p>
                        </div>
                    </div>

                    <div className={styles.mapColumn}>
                        {/* Map Placeholder */}
                        <div className={styles.mapPlaceholder}>
                            <span className={styles.mapLabel}>Mapa de Ubicación</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
