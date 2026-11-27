import MetaVerifiedMark from './MetaVerifiedMark';
import { techProviderText } from './TechProviderBadge';
import styles from './MetaFloatCard.module.css';

// Meta's mark with the verified tick and the Tech Provider line, floating beside a product mockup.
// The parent must be position: relative; the card sits on its top outer corner (above it on phones).
export default function MetaFloatCard({ locale }: { locale: string }) {
    const text = techProviderText(locale);
    return (
        <div className={styles.card}>
            <MetaVerifiedMark height={34} />
            <span>
                <b className={styles.title}>{text.title}</b>
                <small className={styles.sub}>{text.sub}</small>
            </span>
        </div>
    );
}
