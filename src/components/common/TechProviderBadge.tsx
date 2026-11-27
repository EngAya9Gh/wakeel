import { BadgeCheck } from 'lucide-react';

// Wakeel's status with Meta: Tech Provider on the WhatsApp Business Platform (App Review approved
// 2026-11-26). Text only, on purpose: Meta's logo needs Meta's written approval, and the "Meta Business
// Partner" badge is reserved for Meta Business Partners (the Tech Partner tier).
export default function TechProviderBadge({ locale, style }: { locale: string; style?: React.CSSProperties }) {
    const isAr = locale === 'ar';
    return (
        <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 18px',
            borderRadius: '100px',
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            color: '#E2E8F0',
            fontSize: '0.9rem',
            fontWeight: 600,
            lineHeight: 1.4,
            ...style
        }}>
            <BadgeCheck size={18} color="#34D399" aria-hidden="true" />
            <span>
                {isAr
                    ? 'مزوّد تقني معتمد لدى Meta · منصة واتساب للأعمال'
                    : 'Meta Tech Provider · WhatsApp Business Platform'}
            </span>
        </div>
    );
}
