import Image from 'next/image';
import Link from 'next/link';
import styles from './WorkCard.module.css';

interface WorkCardProps {
    id: string;
    title: string;
    image: string;
}

export default function WorkCard({ id, title, image }: WorkCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <Image
                    src={image}
                    alt={title}
                    width={800}
                    height={600}
                    className={styles.image}
                />
                <div className={styles.overlay}>
                    {/* Overlay for effect only */}
                </div>
            </div>
            <h3 className={styles.title}>{title}</h3>
            <Link href={`/works/${id}`} className={styles.button}>
                Saber más +
            </Link>
        </div>
    );
}
