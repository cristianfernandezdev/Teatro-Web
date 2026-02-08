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

                <section className={styles.headerBlock}>
                    <h1 className={styles.title}>{work.title}</h1>
                    <h2 className={styles.director}>Dirección: {work.director}</h2>
                    {work.author && (
                        <p className={styles.credits}>Autoría: {work.author}</p>
                    )}
                </section>

                {/* BLOCK B: SYNOPSIS */}
                <section className={styles.synopsisBlock}>
                    <p className={styles.synopsis}>{work.synopsis}</p>
                </section>

                {/* BLOCK 1: DOSSIER DOWNLOAD (BIG) */}
                {work.dossierUrl && (
                    <section className={styles.downloadSection}>
                        <a href={work.dossierUrl} target="_blank" rel="noopener noreferrer" className={styles.bigDownloadBtn}>
                            VER DOSSIER
                        </a>
                    </section>
                )}

                {/* BLOCK 2: TEASER (VIDEO EMBED) */}
                {work.videoUrl && (
                    <section className={styles.videoBlock}>
                        <h3 className={styles.sectionLabel}>Teaser</h3>
                        <div className={styles.videoWrapper}>
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${work.videoUrl}`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </section>
                )}

                {/* BLOCK 3: GALLERY */}
                {work.gallery.length > 0 && (
                    <section className={styles.dossierBlock}>
                        <h3 className={styles.sectionLabel}>Galería de Fotos</h3>
                        <div className={styles.dossierGrid}>
                            {work.gallery.map((img, index) => (
                                <div key={index} className={styles.dossierItem}>
                                    <Image
                                        src={img}
                                        alt={`Foto ${index + 1}`}
                                        width={600}
                                        height={800}
                                        className={styles.dossierImage}
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* BLOCK 4: RYDER DOWNLOAD */}
                {work.riderUrl && (
                    <section className={styles.downloadSection}>
                        <a href={work.riderUrl} target="_blank" rel="noopener noreferrer" className={styles.downloadBtn}>
                            Descargar Ryder
                        </a>
                    </section>
                )}

                {/* BLOCK 5: REVIEWS (NOTICIAS/CRITICAS) */}
                {work.reviews && work.reviews.length > 0 && (
                    <section className={styles.reviewsBlock}>
                        <h3 className={styles.sectionLabel}>Prensa y Crítica</h3>
                        {work.reviews.map((review, index) => (
                            <div key={index} className={styles.reviewItem}>
                                <p className={styles.reviewQuote}>"{review.quote}"</p>
                                <p className={styles.reviewSource}>— {review.source}</p>
                                {review.url && (
                                    <a href={review.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem', display: 'inline-block' }}>
                                        Leer más
                                    </a>
                                )}
                            </div>
                        ))}
                    </section>
                )}
            </div>
        </main >
    );
}
