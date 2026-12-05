import { getTranslations } from 'next-intl/server';
import PageHeader from '@/components/layout/PageHeader';
import { Link } from '@/i18n/routing';
import { COMPANY } from '@/lib/company';
import { ArrowRight, BadgeCheck, Check, LayoutDashboard, MessageCircle } from 'lucide-react';

const META_BLUE = '#0866FF';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'About' });
    return {
        title: `${t('title')} | WakeeL`,
        description: t('subtitle'),
    };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'About' });

    const isAr = locale === 'ar';
    const metaPoints = t.raw('meta.points') as string[];

    const values = [
        { key: 'innovation', icon: '💡' },
        { key: 'excellence', icon: '🏆' },
        { key: 'integrity', icon: '🤝' },
        { key: 'partnership', icon: '🤜' }
    ];

    const products = [
        { key: 'crm', href: '/services#crm', icon: <LayoutDashboard size={26} />, gradient: 'linear-gradient(135deg, #FF6600, #FF8F3D)' },
        { key: 'whatsapp', href: '/services#whatsappOtp', icon: <MessageCircle size={26} />, gradient: 'linear-gradient(135deg, #25D366, #128C7E)' }
    ];

    return (
        <main style={{ paddingBottom: '160px' }}>
            <PageHeader title={t('title')} subtitle={t('subtitle')} />

            {/* Story & Mission Section - Overlapping Premium Cards */}
            <section style={{ marginTop: '-80px', position: 'relative', zIndex: 3 }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '40px' }}>
                        <div className="animate-fade-in" style={{
                            padding: 'clamp(40px, 7vw, 80px) clamp(24px, 5vw, 50px)',
                            background: 'white',
                            borderRadius: 'clamp(28px, 4vw, 40px)',
                            boxShadow: '0 40px 100px -30px rgba(0,0,0,0.1)',
                            border: '1px solid #F1F5F9',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '24px'
                        }}>
                            <div style={{ width: '40px', height: '6px', background: 'var(--color-primary)', borderRadius: '10px' }}></div>
                            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--color-secondary)', letterSpacing: '-1px' }}>{t('story')}</h2>
                            <p style={{ fontSize: 'clamp(1.05rem, 2vw, 1.2rem)', lineHeight: '1.8', color: 'var(--text-muted)', fontWeight: '500' }}>
                                {t('storyContent')}
                            </p>
                            {/* Legal entity: must match the documents submitted to Meta (see lib/company.ts) */}
                            <p style={{ fontSize: '0.9rem', lineHeight: '1.7', color: '#94A3B8', fontWeight: '500', borderTop: '1px solid #F1F5F9', paddingTop: '20px' }}>
                                {t('legal', { company: COMPANY.legalName[isAr ? 'ar' : 'en'], cr: COMPANY.crNumber })}
                            </p>
                        </div>

                        <div className="animate-fade-in delay-1" style={{
                            padding: 'clamp(40px, 7vw, 80px) clamp(24px, 5vw, 50px)',
                            background: 'white',
                            borderRadius: 'clamp(28px, 4vw, 40px)',
                            boxShadow: '0 40px 100px -30px rgba(0,0,0,0.1)',
                            border: '1px solid #F1F5F9',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '24px'
                        }}>
                            <div style={{ width: '40px', height: '6px', background: 'var(--color-primary)', borderRadius: '10px' }}></div>
                            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--color-secondary)', letterSpacing: '-1px' }}>{t('mission')}</h2>
                            <p style={{ fontSize: 'clamp(1.05rem, 2vw, 1.2rem)', lineHeight: '1.8', color: 'var(--text-muted)', fontWeight: '500' }}>
                                {t('missionText')}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Meta Tech Provider */}
            <section style={{ padding: 'clamp(60px, 9vw, 100px) 0 0' }}>
                <div className="container">
                    <div className="animate-fade-in" style={{
                        position: 'relative',
                        overflow: 'hidden',
                        borderRadius: 'clamp(28px, 4vw, 40px)',
                        padding: 'clamp(36px, 6vw, 64px) clamp(24px, 5vw, 56px)',
                        background: `radial-gradient(90% 120% at ${isAr ? '0%' : '100%'} 0%, rgba(8, 102, 255, 0.32), transparent 60%), var(--color-secondary)`,
                        color: 'white',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                        gap: 'clamp(28px, 5vw, 56px)',
                        alignItems: 'center'
                    }}>
                        <div>
                            <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px 16px',
                                borderRadius: '100px',
                                background: 'rgba(8, 102, 255, 0.16)',
                                border: '1px solid rgba(8, 102, 255, 0.45)',
                                color: '#9EC2FF',
                                fontWeight: '800',
                                fontSize: '0.9rem',
                                marginBottom: '24px'
                            }}>
                                <BadgeCheck size={18} color={META_BLUE} /> {t('meta.badge')}
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.75rem)', fontWeight: '900', lineHeight: 1.3, marginBottom: '20px' }}>
                                {t('meta.title')}
                            </h2>
                            <p style={{ fontSize: 'clamp(1.02rem, 2vw, 1.15rem)', lineHeight: '1.85', color: '#CBD5E1', fontWeight: '500' }}>
                                {t('meta.desc')}
                            </p>
                        </div>

                        <ul style={{ listStyle: 'none', display: 'grid', gap: '14px' }}>
                            {metaPoints.map((point) => (
                                <li key={point} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '14px',
                                    padding: '18px 20px',
                                    borderRadius: '20px',
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    fontWeight: '700',
                                    fontSize: '1.02rem',
                                    lineHeight: '1.5'
                                }}>
                                    <span style={{
                                        width: '34px',
                                        height: '34px',
                                        borderRadius: '11px',
                                        display: 'grid',
                                        placeItems: 'center',
                                        flexShrink: 0,
                                        background: META_BLUE,
                                        color: 'white'
                                    }}>
                                        <Check size={18} strokeWidth={3} />
                                    </span>
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* What we build */}
            <section style={{ padding: 'clamp(70px, 10vw, 120px) 0 0' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: 'clamp(36px, 6vw, 56px)' }}>
                        <div style={{ color: 'var(--color-primary)', fontWeight: '800', letterSpacing: isAr ? 0 : '2px', textTransform: 'uppercase', marginBottom: '12px' }}>
                            {t('build.label')}
                        </div>
                        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '900', color: 'var(--color-secondary)', lineHeight: 1.3 }}>
                            {t('build.title')}
                        </h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '28px' }}>
                        {products.map((product) => (
                            <Link key={product.key} href={product.href} className="glass-card" style={{
                                padding: 'clamp(28px, 5vw, 44px)',
                                borderRadius: '32px',
                                border: '1px solid #F1F5F9',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '16px',
                                textDecoration: 'none',
                                color: 'inherit'
                            }}>
                                <span style={{
                                    width: '56px',
                                    height: '56px',
                                    borderRadius: '18px',
                                    display: 'grid',
                                    placeItems: 'center',
                                    color: 'white',
                                    background: product.gradient
                                }}>
                                    {product.icon}
                                </span>
                                <h3 style={{ fontSize: '1.6rem', fontWeight: '900', color: 'var(--color-secondary)' }}>
                                    {t(`build.${product.key}.name`)}
                                </h3>
                                <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.05rem', fontWeight: '500', flex: 1 }}>
                                    {t(`build.${product.key}.desc`)}
                                </p>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: 'var(--color-primary)', fontWeight: '800' }}>
                                    {t(`build.${product.key}.cta`)}
                                    <ArrowRight size={18} style={{ transform: isAr ? 'scaleX(-1)' : undefined }} />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values Section - Redesigned for visual appeal without icons */}
            <section style={{ padding: 'clamp(80px, 12vw, 140px) 0', background: 'white' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                        <h2 style={{
                            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                            fontWeight: '950',
                            marginBottom: '24px',
                            color: 'var(--color-secondary)',
                            letterSpacing: '-2px'
                        }}>{t('values.title')}</h2>
                        <div style={{ width: '60px', height: '6px', background: 'var(--color-primary)', margin: '0 auto', borderRadius: '10px', opacity: 0.3 }}></div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '24px' }}>
                        {values.map((v, i) => (
                            <div key={v.key} className="animate-fade-in" style={{
                                animationDelay: `${i * 0.1}s`,
                                padding: 'clamp(36px, 5vw, 52px) clamp(24px, 3vw, 32px)',
                                background: 'white',
                                borderRadius: '32px',
                                border: '1px solid #F1F5F9',
                                transition: 'all 0.4s ease',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    fontSize: '5rem',
                                    position: 'absolute',
                                    top: '-20px',
                                    right: '-10px',
                                    opacity: 0.03,
                                    fontWeight: '950',
                                    color: 'var(--color-secondary)',
                                    pointerEvents: 'none'
                                }}>
                                    0{i + 1}
                                </div>
                                <h3 style={{
                                    fontSize: '1.6rem',
                                    fontWeight: '900',
                                    marginBottom: '20px',
                                    color: 'var(--color-secondary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px'
                                }}>
                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)' }}></span>
                                    {t(`values.${v.key}` as any)}
                                </h3>
                                <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '1.1rem', fontWeight: '500' }}>{t(`values.${v.key}Desc` as any)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experts Section - Minimalist & Clean */}

            {/* <section style={{ background: '#F8FAFC', padding: '160px 0' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{
                        fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                        fontWeight: '950',
                        marginBottom: '100px',
                        color: 'var(--color-secondary)',
                        letterSpacing: '-2px'
                    }}>{t('team')}</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '60px' }}>
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                                <div style={{
                                    width: '240px',
                                    height: '240px',
                                    borderRadius: '56px',
                                    background: 'white',
                                    margin: '0 auto 40px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '5rem',
                                    color: '#E2E8F0',
                                    boxShadow: '0 30px 60px -20px rgba(0,0,0,0.05)',
                                    border: '1px solid #F1F5F9'
                                }}>
                                    👤
                                </div>
                                <h3 style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '12px', color: 'var(--color-secondary)' }}>Expert Consultant</h3>
                                <p style={{
                                    color: 'var(--color-primary)',
                                    fontWeight: '800',
                                    textTransform: 'uppercase',
                                    fontSize: '1rem',
                                    letterSpacing: '2px'
                                }}>Core Engineering Team</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
           */}


        </main>
    );
}

