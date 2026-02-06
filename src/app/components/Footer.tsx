import Link from 'next/link';
import { Instagram, Twitter, Facebook, Youtube, Send, Mail, MapPin, Phone } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>

                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Visitamos</h4>
                        <div className={styles.infoItem}>
                            <MapPin size={16} className={styles.icon} />
                            <p>Calle de la Cultura, 10<br />28001 Madrid</p>
                        </div>
                        <div className={styles.infoItem}>
                            <Mail size={16} className={styles.icon} />
                            <a href="mailto:info@teatrodramatico.es" className={styles.link}>info@teatrodramatico.es</a>
                        </div>
                        <div className={styles.infoItem}>
                            <Phone size={16} className={styles.icon} />
                            <p>+34 912 345 678</p>
                        </div>
                    </div>

                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Social</h4>
                        <div className={styles.socialGrid}>
                            <a href="#" className={`${styles.socialIcon} ${styles.instagram}`} aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" className={`${styles.socialIcon} ${styles.twitter}`} aria-label="X"><span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>X</span></a>
                            <a href="#" className={`${styles.socialIcon} ${styles.facebook}`} aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" className={`${styles.socialIcon} ${styles.youtube}`} aria-label="YouTube"><Youtube size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className={styles.divider}></div>

                <div className={styles.bottomSection}>
                    <div className={styles.legal}>
                        <span>&copy; {new Date().getFullYear()} Teatro Dramático Nacional</span>
                        <span className={styles.separator}>—</span>
                        <span className={styles.legalText}>Aviso Legal</span>
                        <span className={styles.separator}>—</span>
                        <span className={styles.legalText}>Privacidad</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
