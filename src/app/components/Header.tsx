'use client';

import Link from 'next/link';
import { useState } from 'react';
import TrisTrasLogo from './TrisTrasLogo';
import styles from './Header.module.css';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <Link href="/">
                    <TrisTrasLogo />
                </Link>
            </div>

            <div className={styles.centerName}>
                TRIS TRAS FARÁNDULA
            </div>

            {/* Hamburger Menu Button - Mobile Only */}
            <button
                className={styles.hamburger}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            {/* Navigation - Desktop + Mobile Dropdown */}
            <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
                <div className={styles.links}>
                    <Link href="/company" className={styles.link} onClick={() => setIsMenuOpen(false)}>La Compañía</Link>
                    <Link href="/contact" className={styles.link} onClick={() => setIsMenuOpen(false)}>Contacto</Link>
                </div>
            </nav>
        </header>
    );
}
