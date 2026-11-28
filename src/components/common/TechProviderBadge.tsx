import MetaVerifiedMark from './MetaVerifiedMark';
import styles from './TechProviderBadge.module.css';

// Wakeel's status with Meta: Tech Provider on the WhatsApp Business Platform (App Review approved
// 2026-11-26). The same wording is on provider.wakeel.cc. A compact pill for the hero and the footer;
// the floating card beside the product is in components/home/WhatsAppShowcase.tsx.
export const techProviderText = (locale: string) => (locale === 'ar'
    ? { title: 'مزوّد تقني معتمد من Meta', sub: 'منصة واتساب للأعمال' }
    : { title: 'Approved Meta Tech Provider', sub: 'WhatsApp Business Platform' });

export default function TechProviderBadge({ locale, style }: { locale: string; style?: React.CSSProperties }) {
    const text = techProviderText(locale);
    return (
        <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            padding: '8px 18px 8px 14px',
            borderRadius: '100px',
            background: 'rgba(255, 255, 255, 0.07)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#E2E8F0',
            fontSize: '0.9rem',
            fontWeight: 600,
            lineHeight: 1.4,
            ...style
        }}>
            <MetaVerifiedMark height={18} />
            <span className={styles.text}>
                <strong style={{ color: 'white', fontWeight: 800 }}>{text.title}</strong>
                <span className={styles.sub}>{text.sub}</span>
            </span>
        </div>
    );
}
