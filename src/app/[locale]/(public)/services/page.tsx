import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import Reveal from '@/components/ui/Reveal';
import ImageSlider from '@/components/ui/ImageSlider';
import MacbookMockup from '@/components/ui/MacbookMockup';
import GooglePlayButton from '@/components/ui/GooglePlayButton';
import WhatsAppScreens from '@/components/services/WhatsAppScreens';
import MetaFloatCard, { metaFloatAnchor } from '@/components/common/MetaFloatCard';
import { WHATSAPP_PLATFORM_URL } from '@/lib/links';
import {
    CheckCircle, Zap, BarChart, Shield, Settings, MessageSquare, Globe, Fingerprint, MapPin,
    BrainCircuit, Magnet, Receipt, CalendarCheck, Ticket, ScanBarcode, MessagesSquare, Shuffle
} from 'lucide-react';

type Pillar = { title: string; desc: string };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Services' });
    return {
        title: `${t('title')} | WakeeL`,
        description: t('subtitle'),
    };
}

const crmScreenshots = [
    { src: '/crm/crm0.jpeg', alt: 'CRM Dashboard Overview' },
    { src: '/crm/crm1_image.jpeg', alt: 'CRM Clients Management' },
    { src: '/crm/client-ai.png', alt: 'CRM Client AI Assistant' },
    { src: '/crm/tickets.png', alt: 'CRM Tickets Management' },
    { src: '/crm/ticket-details.png', alt: 'CRM Ticket Details' },
    { src: '/crm/evaluations.png', alt: 'CRM Ratings Management' },
    { src: '/crm/rating-thanks.png', alt: 'CRM Customer Rating Page' },
    { src: '/crm/appointments-calendar.png', alt: 'CRM Appointments Calendar' },
    { src: '/crm/appointments-day.png', alt: 'CRM Daily Appointments' },
    { src: '/crm/crm3.jpeg', alt: 'CRM Reports & Analytics' },
    { src: '/crm/crm4.jpeg', alt: 'CRM Sales Pipeline' },
    { src: '/crm/crm_image.jpeg', alt: 'CRM Activity Feed' },
    { src: '/crm/5crm.jpeg', alt: 'CRM Interface' },
    { src: '/crm/6crm.jpeg', alt: 'CRM Interface' },
    { src: '/crm/crm7.jpeg', alt: 'CRM Interface' },
    { src: '/crm/crm8.jpeg', alt: 'CRM Interface' },
    { src: '/crm/crm8.jpg', alt: 'CRM Interface' },
    { src: '/crm/crm9.jpeg', alt: 'CRM Interface' },
    { src: '/crm/crmn.jpg', alt: 'CRM Interface' },
    { src: '/crm/crrm9.jpeg', alt: 'CRM Interface' },
    { src: '/crm/crm-1.jpg', alt: 'CRM Interface' },
    { src: '/crm/crm-2.jpg', alt: 'CRM Interface' },
    { src: '/crm/crm-3.jpg', alt: 'CRM Interface' },
    { src: '/crm/crm-5.jpg', alt: 'CRM Interface' },
    { src: '/crm/crm-6.jpg', alt: 'CRM Interface' },
    { src: '/crm/crm-7.jpg', alt: 'CRM Interface' },
];

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Services' });
    const crmT = await getTranslations({ locale, namespace: 'Products.crm' });
    const waPillars = (await getTranslations({ locale, namespace: 'Products.whatsapp' })).raw('pillars') as Pillar[];
    const isRtl = locale === 'ar';

    const crmFeatures = [
        { icon: <BarChart size={32} color="#3B82F6" />, title: t('crmFeature1'), desc: t('crmFeature1Desc') },
        { icon: <Shield size={32} color="#10B981" />, title: t('security'), desc: t('securityDesc') },
        { icon: <CheckCircle size={32} color="#F59E0B" />, title: t('crmFeature2'), desc: t('crmFeature2Desc') },
        { icon: <BrainCircuit size={32} color="#FF6600" />, title: crmT('features.ai.title'), desc: crmT('features.ai.desc') },
        { icon: <Magnet size={32} color="#EC4899" />, title: crmT('features.leads.title'), desc: crmT('features.leads.desc') },
        { icon: <Receipt size={32} color="#8B5CF6" />, title: crmT('features.invoices.title'), desc: crmT('features.invoices.desc') },
        { icon: <CalendarCheck size={32} color="#0EA5E9" />, title: crmT('features.appointments.title'), desc: crmT('features.appointments.desc') },
        { icon: <Ticket size={32} color="#F43F5E" />, title: crmT('features.tickets.title'), desc: crmT('features.tickets.desc') },
        { icon: <ScanBarcode size={32} color="#14B8A6" />, title: crmT('features.inventory.title'), desc: crmT('features.inventory.desc') }
    ];

    return (
        <main style={{ background: '#FAFAFA' }}>

            {/* --- WAKEEL CRM SECTION (DARK PREMIUM - HERO REPLACEMENT) --- */}
            <section id="crm" style={{
                background: 'var(--color-secondary)', // User requested Hero Color
                color: '#FFFFFF',
                padding: 'clamp(130px, 18vw, 200px) 0 clamp(70px, 10vw, 120px) 0', // Increased top padding to account for navbar since PageHeader is gone
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Background glow effects */}
                <div style={{
                    position: 'absolute',
                    top: '-10%', right: '-10%', width: '40%', height: '40%',
                    background: 'radial-gradient(circle, rgba(255,102,0,0.15) 0%, transparent 70%)',
                    zIndex: 0
                }} />

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gap: '60px',
                        alignItems: 'center'
                    }}>
                        {/* Text and Features (Top) */}
                        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                            <Reveal>
                                <div style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    background: 'rgba(255, 102, 0, 0.15)', // Orange glow
                                    border: '1px solid rgba(255, 102, 0, 0.3)', // Orange border
                                    padding: '8px 16px',
                                    borderRadius: '100px',
                                    color: 'var(--color-primary-light)', // Orange text from theme
                                    fontSize: '0.9rem',
                                    fontWeight: '700',
                                    marginBottom: '24px'
                                }}>
                                    <Settings size={16} /> WakeeL CRM
                                </div>
                                <h2 style={{
                                    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                                    fontWeight: '900',
                                    color: '#FFFFFF',
                                    marginBottom: '24px',
                                    lineHeight: 1.1,
                                    letterSpacing: '-1px'
                                }}>
                                    {t('crm')}
                                </h2>
                                <p style={{
                                    fontSize: '1.3rem',
                                    lineHeight: '1.7',
                                    color: '#94A3B8',
                                    marginBottom: '40px'
                                }}>
                                    {t('crmDesc')}
                                </p>
                                {/* CRM CTA Buttons */}
                                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
                                    <Link
                                        href="/contact"
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            background: 'var(--color-primary)',
                                            color: '#fff',
                                            padding: '16px 36px',
                                            borderRadius: '100px',
                                            fontWeight: '800',
                                            fontSize: '1.1rem',
                                            textDecoration: 'none',
                                            boxShadow: '0 10px 30px rgba(255,102,0,0.3)',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        {isRtl ? 'اطلب عرض تجريبي مجاني' : 'Request a Free Demo'}
                                    </Link>
                                    <GooglePlayButton caption={crmT('playCaption')} ariaLabel={crmT('playAria')} />
                                </div>
                            </Reveal>
                        </div>

                        {/* Slider in Macbook Mockup (Middle) */}
                        <Reveal delay={200}>
                            <MacbookMockup>
                                <div style={{ margin: '-1px' }}> {/* To hide slider border in mockup */}
                                    <ImageSlider images={crmScreenshots} />
                                </div>
                            </MacbookMockup>
                        </Reveal>

                        {/* Features Grid (Bottom) */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                            gap: '30px',
                            marginTop: '40px'
                        }}>
                            {crmFeatures.map((feature, idx) => (
                                <Reveal key={feature.title} delay={(idx % 3 + 1) * 100}>
                                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '32px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', height: '100%' }}>
                                        <div style={{ marginBottom: '20px' }}>{feature.icon}</div>
                                        <h4 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '12px', color: '#F8FAFC' }}>{feature.title}</h4>
                                        <p style={{ color: '#94A3B8', lineHeight: '1.6' }}>{feature.desc}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>


            {/* --- WHATSAPP OTP SECTION (DARK MODE PREMIUM) --- */}
            <section id="whatsappOtp" style={{
                background: '#0F172A', // Dark background for WhatsApp
                padding: 'clamp(70px, 10vw, 120px) 0',
                position: 'relative',
                overflow: 'hidden'
            }}>
                 <div style={{
                    position: 'absolute',
                    top: '20%', left: '-10%', width: '40%', height: '40%',
                    background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
                    zIndex: 0
                }} />

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div className="services-detail-grid" style={{ alignItems: 'center' }}>
                        
                        {/* Text Side */}
                        <div style={{ textAlign: 'center' }}>
                            <Reveal>
                                <div style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    background: 'rgba(16, 185, 129, 0.15)',
                                    border: '1px solid rgba(16, 185, 129, 0.3)',
                                    padding: '8px 16px',
                                    borderRadius: '100px',
                                    color: '#34D399',
                                    fontSize: '0.9rem',
                                    fontWeight: '700',
                                    marginBottom: '24px'
                                }}>
                                    <MessageSquare size={16} /> WhatsApp API
                                </div>
                                <h2 style={{
                                    fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                                    fontWeight: '950',
                                    color: '#FFFFFF',
                                    marginBottom: '24px',
                                    lineHeight: 1.1,
                                    letterSpacing: '-1px'
                                }}>
                                    {t('whatsappOtp')}
                                </h2>
                                <p style={{
                                    fontSize: '1.3rem',
                                    lineHeight: '1.7',
                                    color: '#94A3B8',
                                    marginBottom: '40px',
                                    fontWeight: '500'
                                }}>
                                    {t('whatsappOtpDesc')}
                                </p>

                                {/* Feature List */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    {[
                                        { i: <MessagesSquare color="#10B981" size={24} />, t: waPillars[0].title, d: waPillars[0].desc },
                                        { i: <Ticket color="#10B981" size={24} />, t: waPillars[1].title, d: waPillars[1].desc },
                                        { i: <Shuffle color="#10B981" size={24} />, t: waPillars[2].title, d: waPillars[2].desc },
                                        { i: <Zap color="#10B981" size={24} />, t: t('otpFeature1' as any) || (isRtl ? 'سرعة البرق' : 'Lightning Fast'), d: t('otpFeature1Desc' as any) || (isRtl ? 'رسائل التحقق تصل في أقل من ثانية.' : 'Messages arrive in under a second.') },
                                        { i: <Globe color="#10B981" size={24} />, t: t('otpFeature2' as any) || (isRtl ? 'تكامل مرن' : 'Flexible API'), d: t('otpFeature2Desc' as any) || (isRtl ? 'ربط برمجي سهل مع أي لغة برمجة.' : 'Easy API integration.') },
                                        { i: <Fingerprint color="#10B981" size={24} />, t: t('otpFeature3' as any) || (isRtl ? 'موثوقية فائقة' : 'High Reliability'), d: t('otpFeature3Desc' as any) || (isRtl ? 'وصول بنسبة 99.9%.' : '99.9% delivery rate.') }
                                    ].map((feat, idx) => (
                                        <div key={idx} style={{
                                            display: 'flex',
                                            gap: '16px',
                                            background: 'rgba(255,255,255,0.03)',
                                            backdropFilter: 'blur(10px)',
                                            padding: '20px',
                                            borderRadius: '16px',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                                            border: '1px solid rgba(255,255,255,0.05)'
                                        }}>
                                            <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                {feat.i}
                                            </div>
                                            <div>
                                                <h4 style={{ fontWeight: '800', color: '#F8FAFC', fontSize: '1.1rem', marginBottom: '4px' }}>{feat.t}</h4>
                                                <p style={{ color: '#94A3B8', fontSize: '0.95rem' }}>{feat.d}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {/* WhatsApp CTA Buttons */}
                                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '40px', justifyContent: 'center' }}>
                                    <a
                                        href={WHATSAPP_PLATFORM_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            background: '#25D366',
                                            color: '#fff',
                                            padding: '16px 36px',
                                            borderRadius: '100px',
                                            fontWeight: '800',
                                            fontSize: '1.1rem',
                                            textDecoration: 'none',
                                            boxShadow: '0 10px 30px rgba(37,211,102,0.3)',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        {isRtl ? 'ابدأ الآن مجاناً' : 'Get Started Free'}
                                    </a>
                                    <Link
                                        href="/contact"
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            background: 'rgba(255,255,255,0.07)',
                                            color: '#fff',
                                            padding: '16px 36px',
                                            borderRadius: '100px',
                                            fontWeight: '700',
                                            fontSize: '1.1rem',
                                            textDecoration: 'none',
                                            border: '1px solid rgba(255,255,255,0.15)',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        {isRtl ? 'تحدث مع فريقنا' : 'Talk to Our Team'}
                                    </Link>
                                </div>
                            </Reveal>
                        </div>

                        {/* Visual Side: the phone, with the Meta Tech Provider card floating on its outer corner */}
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <Reveal delay={200}>
                                <div className={metaFloatAnchor}>
                                <MetaFloatCard locale={locale} />
                                <div style={{
                                    position: 'relative',
                                    width: '320px',
                                    height: '650px',
                                    background: '#fff',
                                    borderRadius: '40px',
                                    boxShadow: '0 25px 60px -10px rgba(0,0,0,0.5)',
                                    border: '8px solid #334155', // Darker phone border for dark mode
                                    overflow: 'hidden',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}>
                                    {/* Mockup Header */}
                                    <div style={{ background: '#075E54', padding: '24px 20px 16px', color: '#fff' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '40px', height: '40px', background: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <Image src="/logo.svg" alt="WakeeL" width={24} height={24} style={{ objectFit: 'contain' }} />
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: '700', fontSize: '1.1rem' }}>WakeeL System</div>
                                                <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Bot</div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Mockup Body - Chat */}
                                    <div style={{ flex: 1, background: '#E5DDD5', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        <div style={{ alignSelf: 'center', background: 'rgba(0,0,0,0.1)', color: '#555', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', marginBottom: '8px' }}>
                                            {isRtl ? 'اليوم' : 'Today'}
                                        </div>
                                        
                                        {/* Campaign Message (Bot) */}
                                        <div className="animate-fade-in" style={{
                                            background: '#fff',
                                            padding: '10px 14px',
                                            borderRadius: isRtl ? '8px 0 8px 8px' : '0 8px 8px 8px',
                                            maxWidth: '85%',
                                            boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                                            alignSelf: 'flex-start'
                                        }}>
                                            <div style={{ color: '#000', fontSize: '0.85rem', lineHeight: '1.4', fontWeight: '600' }}>
                                                {isRtl ? '✨ نتشرف بدعوتكم لحضور مؤتمر التقنية السنوي غداً في الرياض.' : '✨ You are invited to the annual Tech Conference tomorrow in Riyadh.'}
                                            </div>
                                            <div style={{ fontSize: '0.65rem', color: '#999', textAlign: 'right', marginTop: '4px' }}>10:40</div>
                                        </div>

                                        {/* User Reply (User) */}
                                        <div className="animate-fade-in delay-1" style={{
                                            background: '#dcf8c6',
                                            padding: '10px 14px',
                                            borderRadius: isRtl ? '0 8px 8px 8px' : '8px 0 8px 8px',
                                            maxWidth: '85%',
                                            boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                                            alignSelf: 'flex-end'
                                        }}>
                                            <div style={{ color: '#000', fontSize: '0.85rem', lineHeight: '1.4', fontWeight: '500' }}>
                                                {isRtl ? 'تأكيد الحضور' : 'Confirm Attendance'}
                                            </div>
                                            <div style={{ fontSize: '0.65rem', color: '#667781', textAlign: 'right', marginTop: '4px' }}>10:41</div>
                                        </div>

                                        {/* Chatbot Reply (Bot) */}
                                        <div className="animate-fade-in delay-2" style={{
                                            background: '#fff',
                                            padding: '10px 14px',
                                            borderRadius: isRtl ? '8px 0 8px 8px' : '0 8px 8px 8px',
                                            maxWidth: '85%',
                                            boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                                            alignSelf: 'flex-start'
                                        }}>
                                            <div style={{ color: '#000', fontSize: '0.85rem', lineHeight: '1.4', fontWeight: '500' }}>
                                                {isRtl ? 'تم تأكيد حضورك بنجاح! ننتظرك بكل سرور. إليك موقع الفعالية (Google Maps):' : 'Attendance confirmed successfully! We look forward to seeing you. Here is the event location:'}
                                            </div>
                                            <div style={{ fontSize: '0.65rem', color: '#999', textAlign: 'right', marginTop: '4px' }}>10:41</div>
                                        </div>

                                        {/* Location Message (Bot) */}
                                        <div className="animate-fade-in delay-3" style={{
                                            background: '#fff',
                                            padding: '4px',
                                            borderRadius: isRtl ? '8px 0 8px 8px' : '0 8px 8px 8px',
                                            maxWidth: '85%',
                                            width: '240px',
                                            boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                                            alignSelf: 'flex-start',
                                            marginTop: '4px',
                                            display: 'flex',
                                            flexDirection: 'column'
                                        }}>
                                            <div style={{
                                                width: '100%',
                                                height: '110px',
                                                background: '#e2e8f0',
                                                backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                                                backgroundSize: '16px 16px',
                                                borderRadius: '6px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                position: 'relative',
                                                overflow: 'hidden'
                                            }}>
                                                <MapPin color="#EA4335" size={36} fill="#EA4335" style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))', transform: 'translateY(-4px)' }} />
                                            </div>
                                            <div style={{ padding: '8px 4px 4px' }}>
                                                <div style={{ color: '#000', fontSize: '0.9rem', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    {isRtl ? 'مركز الرياض للمعارض' : 'Riyadh Exhibition Center'}
                                                </div>
                                                <div style={{ color: '#2563EB', fontSize: '0.75rem', marginTop: '2px' }}>
                                                    maps.google.com
                                                </div>
                                            </div>
                                            <div style={{ fontSize: '0.65rem', color: '#999', textAlign: 'right', padding: '0 4px 4px' }}>10:42</div>
                                        </div>
                                    </div>
                                    {/* Notch simulate */}
                                    <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '100px', height: '24px', background: '#334155', borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px' }} />
                                </div>
                                </div>
                            </Reveal>
                        </div>
                    </div>

                    {/* Platform screens + conversation-management features */}
                    <WhatsAppScreens locale={locale} />
                </div>
            </section>

            {/* --- CTA SECTION --- */}
            <section style={{ padding: 'clamp(90px, 14vw, 160px) 0', textAlign: 'center', background: '#FAFAFA' }}>
                <div className="container">
                    <Reveal>
                        <h2 style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)', fontWeight: '950', marginBottom: '24px', letterSpacing: isRtl ? '0' : '-3px', color: 'var(--color-secondary)' }}>
                            {t('ctaTitle')}
                        </h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.5rem', marginBottom: '64px', maxWidth: '750px', marginInline: 'auto', fontWeight: '500', lineHeight: 1.6 }}>
                            {t('ctaSubtitle')}
                        </p>
                        <Link href="/contact" className="btn-primary" style={{ padding: 'clamp(16px, 3vw, 24px) clamp(32px, 8vw, 72px)', fontSize: 'clamp(1.05rem, 2.5vw, 1.4rem)', borderRadius: '100px', boxShadow: '0 20px 40px rgba(0, 102, 255, 0.2)' }}>
                            {t('ctaButton')}
                        </Link>
                    </Reveal>
                </div>
            </section>
        </main>
    );
}
