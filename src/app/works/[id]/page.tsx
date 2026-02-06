'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Header from '../../components/Header';
import { works } from '@/data/works';
import styles from './page.module.css';

export default function WorkDetail() {
    const params = useParams();
    const work = works.find(w => w.id === params.id);

    if (!work) {
        return (
            <div className={styles.notFound}>
                <Header />
                <div className={styles.container}>
                    <h1>Obra no encontrada</h1>
                    <Link href="/" className={styles.backLink}>← Volver al archivo</Link>
                </div>
            </div>
        );
    }

    return (
        <main className={styles.main}>
            <Header />

            <div className={styles.container}>
                <Link href="/" className={styles.backLink}>← Volver</Link>

                {/* BLOCK A: HEADER */}
                <section className={styles.headerBlock}>
                    <h1 className={styles.title}>{work.title}</h1>
                    <h2 className={styles.director}>Dirección: {work.director}</h2>
                    <p className={styles.credits}>Con la colaboración de Centro Dramático Nacional, Teatro Kamikaze y Festival de Otoño.</p>
                </section>

                {/* BLOCK B: SYNOPSIS */}
                <section className={styles.synopsisBlock}>
                    <p className={styles.synopsis}>{work.synopsis}</p>
                </section>

                {/* BLOCK C: DOSSIER GALLERY */}
                <section className={styles.dossierBlock}>
                    <h3 className={styles.sectionLabel}>Dossier de la Obra</h3>
                    <div className={styles.dossierGrid}>
                        {work.gallery.map((img, index) => (
                            <div key={index} className={styles.dossierItem}>
                                <Image
                                    src={img}
                                    alt={`Dossier ${index + 1}`}
                                    width={600}
                                    height={800}
                                    className={styles.dossierImage}
                                />
                            </div>
                        ))}
                    </div>
                </section>

                {/* BLOCK D: VIDEO */}
                <section className={styles.videoBlock}>
                    <h3 className={styles.sectionLabel}>Registro Audiovisual</h3>
                    <div className={styles.videoWrapper}>
                        <iframe
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/${work.videoUrl || 'dQw4w9WgXcQ'}`}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </section>
            </div>
        </main>
    );
}
