import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <Link href="/">TEATRO DRAMÁTICO</Link>
            </div>
            <nav className={styles.nav}>
                <div className={styles.links}>
                    <Link href="/contact" className={styles.link}>Contacto</Link>
                </div>
            </nav>
        </header>
    );
}
