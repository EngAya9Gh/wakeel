import MetaVerifiedMark from './MetaVerifiedMark';
import { techProviderText } from './TechProviderBadge';
import styles from './MetaFloatCard.module.css';

// Meta's mark with the verified tick and the Tech Provider line, floating beside a product mockup.
// Put it inside a wrapper with the class metaFloatAnchor: the card sits on the wrapper's top outer corner,
// and on phones on its top edge (the wrapper then leaves room above for it).
export const metaFloatAnchor = styles.anchor;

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
