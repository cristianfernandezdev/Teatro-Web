import Header from './components/Header';
import WorkCard from './components/WorkCard';
import { works } from '@/data/works';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Header />

      {/* Hero Image Section */}
      {/* Hero Image Section - Commented out to match Larous 'Shows' reference
      <div className={styles.heroSection}>
        <div className={styles.heroImageContainer}>
          <img
            src="https://sanangel.edu.mx/wp-content/uploads/2024/06/obra-de-teatro.webp"
            alt="Teatro Dramático Interior"
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay}></div>
        </div>
      </div>
      */}

      {/* Marquee Section - Commented out to match Larous 'Shows' reference
      <div className={styles.marqueeContainer}>
        <div className={styles.marqueeContent}>
          <span>TEMPORADA 2026 — 2027  ●  NUEVAS DRAMATURGIAS  ●  ESCENA CONTEMPORÁNEA  ●</span>
          <span>TEMPORADA 2026 — 2027  ●  NUEVAS DRAMATURGIAS  ●  ESCENA CONTEMPORÁNEA  ●</span>
          <span>TEMPORADA 2026 — 2027  ●  NUEVAS DRAMATURGIAS  ●  ESCENA CONTEMPORÁNEA  ●</span>
          <span>TEMPORADA 2026 — 2027  ●  NUEVAS DRAMATURGIAS  ●  ESCENA CONTEMPORÁNEA  ●</span>
        </div>
      </div>
      */}

      <div className={styles.container}>
        <div className={styles.gallery}>
          {works.map((work) => (
            <WorkCard
              key={work.id}
              id={work.id}
              title={work.title}
              image={work.coverImage}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
