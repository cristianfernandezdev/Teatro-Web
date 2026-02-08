import Image from 'next/image';
import Link from 'next/link';
import styles from './WorkCard.module.css';

interface WorkCardProps {
    id: string;
    title: string;
    image: string;
}

export default function WorkCard({ id, title, image }: WorkCardProps) {
    if (id.startsWith('vacio')) {
        return (
            <div className={styles.card} style={{ cursor: 'default' }}>
                <div
                    className={styles.imageContainer}
                    style={{ backgroundColor: '#e31c25' }} // Intense heart red background
                />
                {/* Empty title container to maintain layout height but invisible content */}
                <div className={styles.titleContainer} style={{ opacity: 0 }}>
                    <h3 className={styles.title}>&nbsp;</h3>
                </div>
            </div>
        );
    }

    return (
        <Link href={`/works/${id}`} className={styles.card}>
            <div className={styles.imageContainer}>
                <Image
                    src={image}
                    alt={title}
                    width={500} // Higher res for 3-column layout
                    height={375} // 4:3 ratio
                    className={styles.image}
                    style={id === 'mujer-contra-viento' ? { transform: 'scale(1.02)' } : undefined} // Slight zoom to hide white borders
                />
            </div>
            <div className={styles.titleContainer}>
                <h3 className={styles.title}>{title}</h3>
            </div>
            <span className={styles.viewMore}>Ver más &gt; </span>
        </Link>
    );
}
